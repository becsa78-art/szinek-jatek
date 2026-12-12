import React from 'react';
import { AudioLines, Star } from 'lucide-react';
import { GameItem, ThemeId } from '../data/gameItems';
import { ANIMAL_ILLUSTRATIONS } from './AnimalIllustrations';

interface GameGridProps {
  theme: ThemeId;
  items: GameItem[];
  shuffleTick: number;
  activeFlashId: string | null;
  correctId: string | null;
  wrongId: string | null;
  loadingId: string | null;
  feedbackTick: number;
  onItemPress: (item: GameItem) => void;
}

const STAR_PARTICLES = [
  { tx: '-36px', ty: '-34px', delay: '0ms', color: '#FFD426' },
  { tx: '36px', ty: '-36px', delay: '40ms', color: '#FF9F1C' },
  { tx: '-42px', ty: '12px', delay: '60ms', color: '#34C759' },
  { tx: '42px', ty: '16px', delay: '30ms', color: '#FFD426' },
  { tx: '0px', ty: '-44px', delay: '50ms', color: '#38BDF8' },
  { tx: '0px', ty: '40px', delay: '70ms', color: '#FF69B4' },
];

export const GameGrid: React.FC<GameGridProps> = ({
  theme,
  items,
  shuffleTick,
  activeFlashId,
  correctId,
  wrongId,
  loadingId,
  feedbackTick,
  onItemPress,
}) => {
  return (
    <div
      key={shuffleTick}
      className="grid grid-cols-2 grid-rows-5 gap-2.5 sm:gap-3.5 flex-1 min-h-0 w-full animate-shuffle-in"
    >
      {items.map((item) => {
        const isFlashing = activeFlashId === item.id;
        const isCorrect = correctId === item.id;
        const isWrong = wrongId === item.id;
        const isLoading = loadingId === item.id;
        const AnimalSvg = theme === 'animals' ? ANIMAL_ILLUSTRATIONS[item.id] : null;
        const isWhite = item.id === 'feher';

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onItemPress(item)}
            aria-label={item.spokenName}
            style={{
              backgroundColor: item.bgColor,
              borderColor: isCorrect
                ? '#22C55E'
                : isWrong
                  ? '#F43F5E'
                  : item.borderColor || '#CBD5E1',
            }}
            className={`relative flex items-center justify-center w-full h-full min-h-0 rounded-3xl border-[3px] overflow-visible active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
              isCorrect
                ? 'animate-tile-pop ring-4 ring-emerald-400 shadow-[0_0_24px_rgba(34,197,94,0.55)] z-10'
                : isFlashing
                  ? 'animate-tile-pop ring-4 ring-amber-300 shadow-lg z-10'
                  : isWrong
                    ? 'animate-wiggle ring-4 ring-rose-400'
                    : isWhite
                      ? 'shadow-[0_4px_0_#CBD5E1]'
                      : 'shadow-[0_4px_0_rgba(15,23,42,0.14)]'
            }`}
          >
            {/* Subtle glossy highlight for color tiles */}
            {theme === 'colors' && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-3 top-2 h-3 rounded-full ${
                  item.id === 'fekete' ? 'bg-white/12' : isWhite ? 'bg-slate-100/70' : 'bg-white/25'
                }`}
              />
            )}

            {/* Animal Illustration */}
            {theme === 'animals' && AnimalSvg && (
              <div className="w-full h-full p-1.5 sm:p-2.5 flex items-center justify-center pointer-events-none">
                <AnimalSvg className="w-full h-full max-h-full max-w-full drop-shadow-xs" />
              </div>
            )}

            {/* Small soundwave / loading indicator during first TTS generation */}
            {isLoading && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-sky-600 shadow-md border border-sky-200 animate-pulse"
              >
                <AudioLines className="h-4.5 w-4.5" strokeWidth={2.6} />
              </span>
            )}

            {/* Learn mode tap flash overlay */}
            {isFlashing && (
              <span
                key={`flash-${item.id}-${feedbackTick}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl bg-white/45 animate-flash-fade"
              />
            )}

            {/* Correct answer green pulse + starburst */}
            {isCorrect && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[21px] bg-emerald-400/40 animate-pulse"
                />
                {STAR_PARTICLES.map((star, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    style={
                      {
                        '--tx': star.tx,
                        '--ty': star.ty,
                        animationDelay: star.delay,
                      } as React.CSSProperties
                    }
                    className="pointer-events-none absolute z-20 animate-star-burst"
                  >
                    <Star
                      className="h-7 w-7 sm:h-8 sm:w-8 drop-shadow-sm"
                      fill={star.color}
                      color="#FFFFFF"
                      strokeWidth={1.8}
                    />
                  </span>
                ))}
              </>
            )}
          </button>
        );
      })}
    </div>
  );
};
