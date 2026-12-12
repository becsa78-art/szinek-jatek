import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ANIMAL_ITEMS,
  COLOR_ITEMS,
  GameItem,
  GameMode,
  PRAISE_PHRASES,
  ThemeId,
} from './data/gameItems';
import {
  AnimalsThemeIllustration,
  ColorsThemeIllustration,
} from './components/AnimalIllustrations';
import { GameHeader } from './components/GameHeader';
import { GameGrid } from './components/GameGrid';
import { GoodbyeScreen } from './components/GoodbyeScreen';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { speakHungarian, stopSpeaking, unlockAudio } from './utils/speech';

type AppScreen = 'home' | 'game' | 'goodbye';

const SHUFFLE_INTERVAL_MS = 30_000;

function shuffleDifferent(source: GameItem[], previous?: GameItem[]): GameItem[] {
  const arr = [...source];
  for (let attempt = 0; attempt < 3; attempt++) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (!previous || arr.some((item, idx) => item.id !== previous[idx]?.id)) {
      break;
    }
  }
  return arr;
}

function pickRandomItem(items: GameItem[], excludeId?: string): GameItem {
  const pool = excludeId ? items.filter((item) => item.id !== excludeId) : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [theme, setTheme] = useState<ThemeId>('colors');
  const [mode, setMode] = useState<GameMode>('learn');
  const [items, setItems] = useState<GameItem[]>(() => shuffleDifferent(COLOR_ITEMS));
  const [shuffleCycleId, setShuffleCycleId] = useState(0);
  const [gridShuffleTick, setGridShuffleTick] = useState(0);

  // Visual feedback states
  const [activeFlashId, setActiveFlashId] = useState<string | null>(null);
  const [correctId, setCorrectId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [loadingItemId, setLoadingItemId] = useState<string | null>(null);
  const [isSpeakerLoading, setIsSpeakerLoading] = useState(false);
  const [feedbackTick, setFeedbackTick] = useState(0);

  // Quiz mode state
  const [targetItem, setTargetItem] = useState<GameItem | null>(null);
  const [correctStreak, setCorrectStreak] = useState(0);
  const isLockedRef = useRef(false);
  const sessionTokenRef = useRef(0);

  const quizTimeoutRef = useRef<number | null>(null);
  const flashTimeoutRef = useRef<number | null>(null);
  const wrongTimeoutRef = useRef<number | null>(null);

  const clearPendingTimers = useCallback(() => {
    sessionTokenRef.current += 1;
    if (quizTimeoutRef.current !== null) {
      window.clearTimeout(quizTimeoutRef.current);
      quizTimeoutRef.current = null;
    }
    if (flashTimeoutRef.current !== null) {
      window.clearTimeout(flashTimeoutRef.current);
      flashTimeoutRef.current = null;
    }
    if (wrongTimeoutRef.current !== null) {
      window.clearTimeout(wrongTimeoutRef.current);
      wrongTimeoutRef.current = null;
    }
    isLockedRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimers();
      stopSpeaking();
    };
  }, [clearPendingTimers]);

  // 30-second shuffle timer in Learn mode
  useEffect(() => {
    if (screen !== 'game' || mode !== 'learn') {
      return;
    }
    const timer = window.setTimeout(() => {
      setItems((prev) => shuffleDifferent(prev, prev));
      setShuffleCycleId((c) => c + 1);
      setGridShuffleTick((t) => t + 1);
    }, SHUFFLE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [screen, mode, shuffleCycleId]);

  const handleSelectTheme = (chosenTheme: ThemeId) => {
    unlockAudio();
    clearPendingTimers();
    stopSpeaking();
    const baseItems = chosenTheme === 'colors' ? COLOR_ITEMS : ANIMAL_ITEMS;
    setTheme(chosenTheme);
    setMode('learn');
    setItems(shuffleDifferent(baseItems));
    setShuffleCycleId((c) => c + 1);
    setGridShuffleTick((t) => t + 1);
    setActiveFlashId(null);
    setCorrectId(null);
    setWrongId(null);
    setLoadingItemId(null);
    setIsSpeakerLoading(false);
    setTargetItem(null);
    setCorrectStreak(0);
    setScreen('game');
  };

  const handleSelectMode = (nextMode: GameMode) => {
    if (nextMode === mode) return;
    unlockAudio();
    clearPendingTimers();
    stopSpeaking();
    setActiveFlashId(null);
    setCorrectId(null);
    setWrongId(null);
    setLoadingItemId(null);
    setIsSpeakerLoading(false);
    setMode(nextMode);

    if (nextMode === 'learn') {
      setTargetItem(null);
      setShuffleCycleId((c) => c + 1);
    } else {
      const baseItems = theme === 'colors' ? COLOR_ITEMS : ANIMAL_ITEMS;
      const shuffled = shuffleDifferent(baseItems, items);
      const firstTarget = pickRandomItem(shuffled);
      setItems(shuffled);
      setGridShuffleTick((t) => t + 1);
      setCorrectStreak(0);
      setTargetItem(firstTarget);
      void speakHungarian(firstTarget.spokenName, {
        onLoadingChange: (loading) => setIsSpeakerLoading(loading),
      });
    }
  };

  const handleGoHome = () => {
    clearPendingTimers();
    stopSpeaking();
    setActiveFlashId(null);
    setCorrectId(null);
    setWrongId(null);
    setLoadingItemId(null);
    setIsSpeakerLoading(false);
    setTargetItem(null);
    setScreen('home');
  };

  const handleExit = () => {
    unlockAudio();
    clearPendingTimers();
    setActiveFlashId(null);
    setCorrectId(null);
    setWrongId(null);
    setLoadingItemId(null);
    setIsSpeakerLoading(false);
    setTargetItem(null);
    setScreen('goodbye');
    void speakHungarian('Szia!');
  };

  const handleRestart = () => {
    unlockAudio();
    clearPendingTimers();
    stopSpeaking();
    setScreen('home');
  };

  const handleRepeatQuestion = () => {
    unlockAudio();
    if (mode === 'quiz' && targetItem) {
      void speakHungarian(targetItem.spokenName, {
        onLoadingChange: (loading) => setIsSpeakerLoading(loading),
      });
    }
  };

  const handleItemPress = (item: GameItem) => {
    unlockAudio();

    if (mode === 'learn') {
      setActiveFlashId(item.id);
      setFeedbackTick((t) => t + 1);
      if (flashTimeoutRef.current !== null) {
        window.clearTimeout(flashTimeoutRef.current);
      }
      flashTimeoutRef.current = window.setTimeout(() => {
        setActiveFlashId(null);
      }, 320);

      void speakHungarian(item.spokenName, {
        onLoadingChange: (loading) => {
          setLoadingItemId((prev) =>
            loading ? item.id : prev === item.id ? null : prev
          );
        },
      });
      return;
    }

    // Quiz mode
    if (isLockedRef.current || !targetItem) {
      return;
    }

    if (item.id === targetItem.id) {
      isLockedRef.current = true;
      const currentSession = sessionTokenRef.current;
      const pressedAt = performance.now();

      setWrongId(null);
      setCorrectId(item.id);
      const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
      const nextStreak = correctStreak + 1;
      setCorrectStreak(nextStreak);

      const scheduleNextQuestion = () => {
        if (sessionTokenRef.current !== currentSession) return;
        const elapsed = performance.now() - pressedAt;
        const remainingDelay = Math.max(450, 1500 - elapsed);

        quizTimeoutRef.current = window.setTimeout(() => {
          if (sessionTokenRef.current !== currentSession) return;
          const shouldReshuffle = nextStreak % 5 === 0;
          let currentItems = items;
          if (shouldReshuffle) {
            currentItems = shuffleDifferent(items, items);
            setItems(currentItems);
            setGridShuffleTick((t) => t + 1);
          }
          const nextTarget = pickRandomItem(currentItems, item.id);
          setCorrectId(null);
          setTargetItem(nextTarget);
          isLockedRef.current = false;
          void speakHungarian(nextTarget.spokenName, {
            onLoadingChange: (loading) => setIsSpeakerLoading(loading),
          });
        }, remainingDelay);
      };

      void speakHungarian(praise, {
        onLoadingChange: (loading) => {
          setLoadingItemId((prev) =>
            loading ? item.id : prev === item.id ? null : prev
          );
        },
        onEnd: scheduleNextQuestion,
        onError: scheduleNextQuestion,
      });
    } else {
      setWrongId(item.id);
      setFeedbackTick((t) => t + 1);
      if (wrongTimeoutRef.current !== null) {
        window.clearTimeout(wrongTimeoutRef.current);
      }
      wrongTimeoutRef.current = window.setTimeout(() => {
        setWrongId(null);
      }, 480);

      void speakHungarian('Nem-nem. Próbáld újra!', {
        onLoadingChange: (loading) => {
          setLoadingItemId((prev) =>
            loading ? item.id : prev === item.id ? null : prev
          );
        },
      });
    }
  };

  if (screen === 'goodbye') {
    return (
      <>
        <GoodbyeScreen onRestart={handleRestart} />
        <OfflineIndicator />
      </>
    );
  }

  if (screen === 'home') {
    return (
      <main className="relative flex h-dvh w-full flex-col items-center justify-center bg-gradient-to-b from-[#FFF9EE] via-[#FFF6E5] to-[#FFEED4] p-4 sm:p-6 overflow-hidden">
        {/* Quiet top-right install button for parents (icon-only, hidden once installed) */}
        <div className="absolute top-3 right-3 z-20">
          <PWAInstallButton />
        </div>

        <div className="flex w-full max-w-md md:max-w-3xl flex-1 min-h-0 flex-col md:flex-row items-stretch justify-center gap-5 sm:gap-6 py-8 sm:py-10">
          {/* Színek theme button */}
          <button
            type="button"
            onClick={() => handleSelectTheme('colors')}
            aria-label="Színek"
            className="flex flex-1 min-h-0 flex-col items-center justify-center rounded-[2.25rem] bg-white p-5 sm:p-8 border-4 border-amber-300 shadow-[0_10px_0_#F59E0B] active:translate-y-1.5 active:scale-[0.97] active:shadow-[0_3px_0_#F59E0B] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 animate-fade-up"
          >
            <div className="w-full h-full max-h-[210px] flex items-center justify-center pointer-events-none">
              <ColorsThemeIllustration className="w-full h-full max-w-[260px]" />
            </div>
          </button>

          {/* Állatok theme button */}
          <button
            type="button"
            onClick={() => handleSelectTheme('animals')}
            aria-label="Állatok"
            className="flex flex-1 min-h-0 flex-col items-center justify-center rounded-[2.25rem] bg-[#F2FBF7] p-5 sm:p-8 border-4 border-emerald-300 shadow-[0_10px_0_#34D399] active:translate-y-1.5 active:scale-[0.97] active:shadow-[0_3px_0_#34D399] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 animate-fade-up"
          >
            <div className="w-full h-full max-h-[210px] flex items-center justify-center pointer-events-none">
              <AnimalsThemeIllustration className="w-full h-full max-w-[280px]" />
            </div>
          </button>
        </div>

        <OfflineIndicator />
      </main>
    );
  }

  // Game Board Screen
  return (
    <main className="flex h-dvh w-full flex-col bg-[#FFF9EE] p-2.5 sm:p-4 overflow-hidden">
      <div className="mx-auto flex h-full w-full max-w-lg md:max-w-2xl flex-col gap-2 sm:gap-2.5 min-h-0">
        <GameHeader
          mode={mode}
          isSpeakerLoading={isSpeakerLoading}
          onGoHome={handleGoHome}
          onSelectMode={handleSelectMode}
          onRepeatQuestion={handleRepeatQuestion}
          onExit={handleExit}
        />

        {/* Thin 30-second countdown progress bar in Learn mode */}
        <div className="h-2 w-full shrink-0 overflow-hidden rounded-full bg-amber-200/60">
          {mode === 'learn' ? (
            <div
              key={shuffleCycleId}
              className="h-full w-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-400 animate-countdown-30s"
            />
          ) : (
            <div className="h-full w-full rounded-full bg-violet-300/60" />
          )}
        </div>

        <GameGrid
          theme={theme}
          items={items}
          shuffleTick={gridShuffleTick}
          activeFlashId={activeFlashId}
          correctId={correctId}
          wrongId={wrongId}
          loadingId={loadingItemId}
          feedbackTick={feedbackTick}
          onItemPress={handleItemPress}
        />
      </div>

      <OfflineIndicator />
    </main>
  );
}
