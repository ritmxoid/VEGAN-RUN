import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  bestScore: number;
  badgeLevel: number;
  stallsCleared: number;
  transformedCount: number;
}

export interface RunStatsPayload {
  score: number;
  badgeLevel: number;
  stallsCleared: number;
  transformedCount: number;
}

function sanitizeDisplayName(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  return trimmed.slice(0, 30);
}

function sanitizeEmail(raw: string): string {
  return raw.trim().slice(0, 120);
}

function clampStats(stats?: Partial<RunStatsPayload>) {
  return {
    bestScore: Math.max(0, Math.min(100_000_000, Math.floor(stats?.score ?? 0))),
    badgeLevel: Math.max(0, Math.min(7, Math.floor(stats?.badgeLevel ?? 0))),
    stallsCleared: Math.max(0, Math.min(1_000_000, Math.floor(stats?.stallsCleared ?? 0))),
    transformedCount: Math.max(0, Math.min(10_000_000, Math.floor(stats?.transformedCount ?? 0))),
  };
}

export async function registerPlayerWithEmail(
  name: string,
  email: string,
  password: string,
  initialStats?: Partial<RunStatsPayload>
): Promise<User> {
  const cleanName = sanitizeDisplayName(name);
  const cleanEmail = sanitizeEmail(email);

  const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  const user = credential.user;

  await updateProfile(user, { displayName: cleanName });

  const userDocPath = `users/${user.uid}`;
  try {
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      displayName: cleanName,
      email: cleanEmail,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, userDocPath);
  }

  const clamped = clampStats(initialStats);
  const leaderboardDocPath = `leaderboard/${user.uid}`;
  try {
    await setDoc(doc(db, 'leaderboard', user.uid), {
      uid: user.uid,
      displayName: cleanName,
      bestScore: clamped.bestScore,
      badgeLevel: clamped.badgeLevel,
      stallsCleared: clamped.stallsCleared,
      transformedCount: clamped.transformedCount,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, leaderboardDocPath);
  }

  return user;
}

export async function signInPlayerWithEmail(
  email: string,
  password: string,
  pendingStats?: Partial<RunStatsPayload>
): Promise<User> {
  const cleanEmail = sanitizeEmail(email);
  const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
  const user = credential.user;

  if (pendingStats && (pendingStats.score ?? 0) > 0) {
    await submitPlayerScore(user, {
      score: pendingStats.score ?? 0,
      badgeLevel: pendingStats.badgeLevel ?? 0,
      stallsCleared: pendingStats.stallsCleared ?? 0,
      transformedCount: pendingStats.transformedCount ?? 0,
    });
  }

  return user;
}

export async function signInPlayerWithGoogle(
  pendingStats?: Partial<RunStatsPayload>
): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  const credential = await signInWithPopup(auth, provider);
  const user = credential.user;

  const cleanName =
    sanitizeDisplayName(user.displayName || '') ||
    sanitizeDisplayName(user.email?.split('@')[0] || '') ||
    'Vegan Hero';
  const cleanEmail = sanitizeEmail(user.email || `${user.uid}@google.local`);

  const userDocPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userDocPath);
  }

  if (!userSnap.exists()) {
    try {
      await setDoc(userRef, {
        uid: user.uid,
        displayName: cleanName,
        email: cleanEmail,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userDocPath);
    }
  }

  await submitPlayerScore(user, {
    score: pendingStats?.score ?? 0,
    badgeLevel: pendingStats?.badgeLevel ?? 0,
    stallsCleared: pendingStats?.stallsCleared ?? 0,
    transformedCount: pendingStats?.transformedCount ?? 0,
  });

  return user;
}

export async function signOutPlayer(): Promise<void> {
  await signOut(auth);
}

export async function submitPlayerScore(user: User, stats: RunStatsPayload): Promise<void> {
  const leaderboardPath = `leaderboard/${user.uid}`;
  const ref = doc(db, 'leaderboard', user.uid);
  const clamped = clampStats(stats);
  const displayName =
    sanitizeDisplayName(user.displayName || '') ||
    sanitizeDisplayName(user.email?.split('@')[0] || '') ||
    'Vegan Hero';

  let existingSnap;
  try {
    existingSnap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, leaderboardPath);
  }

  if (!existingSnap.exists()) {
    try {
      await setDoc(ref, {
        uid: user.uid,
        displayName,
        bestScore: clamped.bestScore,
        badgeLevel: clamped.badgeLevel,
        stallsCleared: clamped.stallsCleared,
        transformedCount: clamped.transformedCount,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, leaderboardPath);
    }
    return;
  }

  const prev = existingSnap.data();
  const prevBest = typeof prev.bestScore === 'number' ? prev.bestScore : 0;
  const prevBadge = typeof prev.badgeLevel === 'number' ? prev.badgeLevel : 0;
  const prevStalls = typeof prev.stallsCleared === 'number' ? prev.stallsCleared : 0;
  const prevTransformed = typeof prev.transformedCount === 'number' ? prev.transformedCount : 0;

  const nextBest = Math.max(prevBest, clamped.bestScore);
  const nextBadge = Math.max(prevBadge, clamped.badgeLevel);
  const nextStalls = Math.max(prevStalls, clamped.stallsCleared);
  const nextTransformed = Math.max(prevTransformed, clamped.transformedCount);

  // Only perform write if any personal best metric improved
  if (
    nextBest > prevBest ||
    nextBadge > prevBadge ||
    nextStalls > prevStalls ||
    nextTransformed > prevTransformed
  ) {
    try {
      await updateDoc(ref, {
        displayName,
        bestScore: nextBest,
        badgeLevel: nextBadge,
        stallsCleared: nextStalls,
        transformedCount: nextTransformed,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, leaderboardPath);
    }
  }
}

export function subscribeLeaderboard(
  onData: (entries: LeaderboardEntry[]) => void,
  onError?: (error: unknown) => void
): () => void {
  const path = 'leaderboard';
  const q = query(collection(db, path), orderBy('bestScore', 'desc'), limit(50));

  return onSnapshot(
    q,
    (snapshot) => {
      const rows: LeaderboardEntry[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          uid: typeof data.uid === 'string' ? data.uid : d.id,
          displayName: typeof data.displayName === 'string' ? data.displayName : 'Player',
          bestScore: typeof data.bestScore === 'number' ? data.bestScore : 0,
          badgeLevel: typeof data.badgeLevel === 'number' ? data.badgeLevel : 0,
          stallsCleared: typeof data.stallsCleared === 'number' ? data.stallsCleared : 0,
          transformedCount: typeof data.transformedCount === 'number' ? data.transformedCount : 0,
        };
      });
      onData(rows);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}
