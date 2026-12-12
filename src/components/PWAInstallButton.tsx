import React, { useState } from 'react';
import { Download, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label="Alkalmazás telepítése"
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-slate-700 shadow-sm border-2 border-amber-200/80 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
      >
        <Download className="h-6 w-6" strokeWidth={2.5} />
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Telepítés főképernyőre"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-slate-700 shadow-sm border-2 border-amber-200/80 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
        >
          <Download className="h-6 w-6" strokeWidth={2.5} />
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-6"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-xs rounded-3xl bg-white p-6 shadow-2xl border-4 border-amber-200 flex flex-col items-center gap-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-center gap-4 w-full py-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <Share className="h-8 w-8" strokeWidth={2.5} />
                </div>
                <span className="text-3xl font-bold text-slate-300" aria-hidden="true">→</span>
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <PlusSquare className="h-8 w-8" strokeWidth={2.5} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Bezárás"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-700 active:scale-95 transition-transform"
              >
                <X className="h-7 w-7" strokeWidth={2.8} />
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
