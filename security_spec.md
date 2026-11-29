# Security Specification — VEGAN RUN: GREEN MAGIC

## 1. Data Invariants
- `/users/{userId}` stores private account PII (`email`) and may only be read (`get`) or written by `request.auth.uid == userId`. Listing `/users` is strictly forbidden.
- `/leaderboard/{playerId}` stores ONLY public non-PII game statistics (`displayName`, `bestScore`, `badgeLevel`, `stallsCleared`, `transformedCount`, `uid`, timestamps).
- A player may only create or update their own `/leaderboard/{playerId}` document (`request.auth.uid == playerId`), and `bestScore` may never decrease on update.
- All timestamps (`createdAt`, `updatedAt`) must equal `request.time`; `uid` and `createdAt` are immutable after creation.

## 2. Adversarial Payloads Blocked by Rules
1. Unauthenticated write to `/leaderboard/{id}` -> `PERMISSION_DENIED`
2. Authenticated user writing to another user's `/leaderboard/{otherUid}` -> `PERMISSION_DENIED`
3. Reading another user's `/users/{otherUid}` (PII leak) -> `PERMISSION_DENIED`
4. Listing `/users` collection (PII scraping) -> `PERMISSION_DENIED`
5. Shadow field injection (`isAdmin: true` or `email: "..."` in `/leaderboard/{uid}`) -> `PERMISSION_DENIED`
6. Decreasing `bestScore` on update -> `PERMISSION_DENIED`
7. Out-of-range `bestScore` (`< 0` or `> 100000000`) or `badgeLevel` (`> 7`) -> `PERMISSION_DENIED`
8. Spoofed `createdAt` or `updatedAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`
9. Oversized `displayName` (`> 30` chars) or empty `displayName` -> `PERMISSION_DENIED`
10. Invalid document ID containing special characters or `> 128` chars -> `PERMISSION_DENIED`
11. Unbounded `list` query on `/leaderboard` without `limit <= 50` -> `PERMISSION_DENIED`
12. Mutating immutable `uid` or `email` on `/users/{uid}` update -> `PERMISSION_DENIED`
