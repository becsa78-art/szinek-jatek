import React from 'react';
import { RotateCcw } from 'lucide-react';

interface GoodbyeScreenProps {
  onRestart: () => void;
}

export const GoodbyeScreen: React.FC<GoodbyeScreenProps> = ({ onRestart }) => {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-center gap-10 bg-gradient-to-b from-[#FFF9EE] to-[#FFEFC7] p-6">
      <div className="w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center animate-fade-up">
        {/* Smiling Sunny Buddy waving goodbye */}
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md" aria-hidden="true">
          {/* Soft rays */}
          <g stroke="#FFD426" strokeWidth="10" strokeLinecap="round">
            <line x1="100" y1="12" x2="100" y2="28" />
            <line x1="100" y1="172" x2="100" y2="188" />
            <line x1="12" y1="100" x2="28" y2="100" />
            <line x1="172" y1="100" x2="188" y2="100" />
            <line x1="37" y1="37" x2="49" y2="49" />
            <line x1="151" y1="151" x2="163" y2="163" />
            <line x1="163" y1="37" x2="151" y2="49" />
            <line x1="49" y1="151" x2="37" y2="163" />
          </g>
          {/* Face circle */}
          <circle cx="100" cy="100" r="62" fill="#FFD94A" stroke="#F59E0B" strokeWidth="5" />
          {/* Happy curved eyes */}
          <path d="M 68 88 Q 77 75 86 88" fill="none" stroke="#3A2E2A" strokeWidth="6" strokeLinecap="round" />
          <path d="M 114 88 Q 123 75 132 88" fill="none" stroke="#3A2E2A" strokeWidth="6" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="64" cy="108" rx="10" ry="6" fill="#FF758F" opacity="0.55" />
          <ellipse cx="136" cy="108" rx="10" ry="6" fill="#FF758F" opacity="0.55" />
          {/* Big cheerful smile */}
          <path d="M 74 114 Q 100 142 126 114" fill="none" stroke="#3A2E2A" strokeWidth="6.5" strokeLinecap="round" />
        </svg>
      </div>

      <button
        type="button"
        onClick={onRestart}
        aria-label="Újra"
        className="flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-emerald-500 text-white border-4 border-emerald-600 shadow-[0_8px_0_#047857] active:translate-y-1.5 active:scale-95 active:shadow-[0_2px_0_#047857] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 animate-fade-up"
      >
        <RotateCcw className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={2.8} />
      </button>
    </main>
  );
};
