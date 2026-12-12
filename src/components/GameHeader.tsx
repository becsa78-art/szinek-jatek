import React from 'react';
import { AudioLines, DoorOpen, Hand, HelpCircle, Home, Volume2 } from 'lucide-react';
import { GameMode } from '../data/gameItems';

interface GameHeaderProps {
  mode: GameMode;
  isSpeakerLoading?: boolean;
  onGoHome: () => void;
  onSelectMode: (mode: GameMode) => void;
  onRepeatQuestion: () => void;
  onExit: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  mode,
  isSpeakerLoading = false,
  onGoHome,
  onSelectMode,
  onRepeatQuestion,
  onExit,
}) => {
  return (
    <header className="flex items-center justify-between gap-2 px-1 py-1 shrink-0">
      {/* 1. Theme Switcher / Home Icon */}
      <button
        type="button"
        onClick={onGoHome}
        aria-label="Főmenü"
        className="flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-amber-600 border-2 border-amber-200 shadow-[0_4px_0_#FDE68A] active:translate-y-0.5 active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
      >
        <Home className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.6} />
      </button>

      {/* 2. Game Mode Switcher + Speaker (in Quiz mode) */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-2xl bg-amber-100/80 p-1.5 border border-amber-200/80">
          <button
            type="button"
            onClick={() => onSelectMode('learn')}
            aria-label="Tanuló mód"
            aria-pressed={mode === 'learn'}
            className={`flex h-11 w-14 sm:h-12 sm:w-16 items-center justify-center rounded-xl transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
              mode === 'learn'
                ? 'bg-sky-500 text-white shadow-[0_3px_0_#0284C7] scale-[1.03]'
                : 'bg-white/70 text-slate-500 active:scale-95'
            }`}
          >
            <Hand className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={() => onSelectMode('quiz')}
            aria-label="Gyakorló mód"
            aria-pressed={mode === 'quiz'}
            className={`flex h-11 w-14 sm:h-12 sm:w-16 items-center justify-center rounded-xl transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-400 ${
              mode === 'quiz'
                ? 'bg-violet-500 text-white shadow-[0_3px_0_#6D28D9] scale-[1.03]'
                : 'bg-white/70 text-slate-500 active:scale-95'
            }`}
          >
            <HelpCircle className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.7} />
          </button>
        </div>

        {mode === 'quiz' && (
          <button
            type="button"
            onClick={onRepeatQuestion}
            aria-label="Kérdés megismétlése"
            className="flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white border-2 border-emerald-600 shadow-[0_4px_0_#047857] active:translate-y-0.5 active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400"
          >
            {isSpeakerLoading ? (
              <AudioLines className="h-7 w-7 sm:h-8 sm:w-8 animate-pulse" strokeWidth={2.6} />
            ) : (
              <Volume2 className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.6} />
            )}
          </button>
        )}
      </div>

      {/* 3. Exit Button */}
      <button
        type="button"
        onClick={onExit}
        aria-label="Kilépés"
        className="flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500 text-white border-2 border-rose-600 shadow-[0_4px_0_#BE123C] active:translate-y-0.5 active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-400"
      >
        <DoorOpen className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.6} />
      </button>
    </header>
  );
};
