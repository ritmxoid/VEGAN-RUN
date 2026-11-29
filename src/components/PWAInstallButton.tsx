import { Download, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { LANGUAGES, LanguageCode, TRANSLATIONS } from '../game/i18n';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: LanguageCode;
  isPlaying?: boolean;
}

export function PWAInstallButton({ language, isPlaying = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [expanded, setExpanded] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  const t = TRANSLATIONS[language];
  const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setExpanded(false);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, []);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <div
        className="pointer-events-auto absolute bottom-3 left-3 z-40"
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClick}
          aria-label={t.pwaInstallPrompt}
          title={t.pwaInstallPrompt}
          className={`flex items-center overflow-hidden rounded-full border border-emerald-400/45 bg-slate-950/90 text-emerald-100 shadow-[0_4px_18px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-500 ease-out active:scale-95 hover:border-emerald-300 hover:bg-slate-900 ${
            expanded
              ? 'max-w-[290px] gap-2 px-3 py-1.5 text-[11px] font-bold opacity-100'
              : `max-w-[78px] gap-1 px-2.5 py-1 text-[10px] font-extrabold tracking-wider ${
                  isPlaying ? 'opacity-65 hover:opacity-100' : 'opacity-90 hover:opacity-100'
                }`
          }`}
        >
          <Download className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="truncate whitespace-nowrap">
            {expanded ? t.pwaInstallPrompt : t.pwaBadge}
          </span>
        </button>
      </div>

      {showGuide && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border border-emerald-400/30 bg-slate-900 p-4 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-emerald-400" />
                <h2 className="text-sm font-extrabold text-white">{t.pwaGuideTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t.pwaClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-slate-300">
              {isIOS ? t.pwaGuideIos : t.pwaGuideBrowser}
            </p>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-xl bg-emerald-400 py-2 text-xs font-black text-slate-950 transition hover:brightness-105 active:scale-95"
            >
              {t.pwaClose}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
