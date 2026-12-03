import React from 'react';
import { Pause, Play, Minus, Plus, X } from 'lucide-react';
import { Language } from '../types';
import { useAppTheme } from '../theme/ThemeContext';
import { sacredHaptics } from '../services/haptics';

const SPEED_STEPS = [0.2, 0.5, 1, 1.5, 2, 2.5, 3, 5] as const;

interface FloatingAutoScrollBarProps {
  isActive: boolean;
  isPaused?: boolean;
  speed: number;
  language: Language;
  onTogglePlayPause: () => void;
  onChangeSpeed: (nextSpeed: number) => void;
  onClose: () => void;
}

export const FloatingAutoScrollBar: React.FC<FloatingAutoScrollBarProps> = ({
  isActive,
  isPaused = false,
  speed,
  language,
  onTogglePlayPause,
  onChangeSpeed,
  onClose,
}) => {
  const { theme } = useAppTheme();

  if (!isActive) return null;

  const currentIdx = (SPEED_STEPS as readonly number[]).reduce((bestIdx: number, val: number, idx: number) => {
    return Math.abs(val - speed) < Math.abs(SPEED_STEPS[bestIdx] - speed) ? idx : bestIdx;
  }, 2);

  const canSlowDown = currentIdx > 0;
  const canSpeedUp = currentIdx < SPEED_STEPS.length - 1;

  const handleStep = (delta: -1 | 1) => {
    sacredHaptics.lightTap();
    const nextIdx = Math.min(SPEED_STEPS.length - 1, Math.max(0, currentIdx + delta));
    onChangeSpeed(SPEED_STEPS[nextIdx]);
  };

  return (
    <div
      id="floating-autoscroll-mini-bar"
      role="region"
      aria-label={language === 'pb' ? 'ਸਵੈ-ਸਕ੍ਰੋਲ ਕੰਟਰੋਲ' : language === 'en' ? 'Auto-Scroll Controller' : 'स्वतः स्क्रॉल नियंत्रक'}
      style={{
        backgroundColor: theme.cardBg,
        borderColor: theme.accentGold,
        color: theme.textPrimary,
      }}
      className="fixed bottom-12 right-3 sm:bottom-14 sm:right-6 z-45 rounded-2xl border-2 shadow-2xl backdrop-blur-md px-2.5 py-1.5 flex items-center gap-1.5 print:hidden animate-fadeIn"
    >
      <button
        type="button"
        onClick={() => {
          sacredHaptics.lightTap();
          onTogglePlayPause();
        }}
        style={{ backgroundColor: theme.buttonPrimaryBg, color: theme.buttonPrimaryText }}
        className="w-8 h-8 rounded-xl flex items-center justify-center shadow-xs hover:opacity-95 active:scale-95 transition cursor-pointer shrink-0"
        title={isPaused ? (language === 'pb' ? 'ਚਲਾਓ' : language === 'en' ? 'Resume' : 'चलाएं') : (language === 'pb' ? 'ਰੋਕੋ' : language === 'en' ? 'Pause' : 'रोकें')}
        aria-label={isPaused ? 'Resume Auto-Scroll' : 'Pause Auto-Scroll'}
      >
        {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
      </button>

      <button
        type="button"
        disabled={!canSlowDown}
        onClick={() => handleStep(-1)}
        style={{ borderColor: theme.cardBorder, backgroundColor: theme.bgSecondary }}
        className="w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold disabled:opacity-35 hover:opacity-90 active:scale-95 transition cursor-pointer shrink-0"
        title={language === 'pb' ? 'ਹੌਲੀ ਕਰੋ' : language === 'en' ? 'Slower' : 'धीमा करें'}
        aria-label="Decrease auto-scroll speed"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>

      <span
        style={{ color: theme.sacredMaroon }}
        className="px-2 py-0.5 text-xs font-mono font-black tabular-nums min-w-[38px] text-center select-none"
      >
        {speed}x
      </span>

      <button
        type="button"
        disabled={!canSpeedUp}
        onClick={() => handleStep(1)}
        style={{ borderColor: theme.cardBorder, backgroundColor: theme.bgSecondary }}
        className="w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold disabled:opacity-35 hover:opacity-90 active:scale-95 transition cursor-pointer shrink-0"
        title={language === 'pb' ? 'ਤੇਜ਼ ਕਰੋ' : language === 'en' ? 'Faster' : 'तेज़ करें'}
        aria-label="Increase auto-scroll speed"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>

      <button
        type="button"
        onClick={() => {
          sacredHaptics.lightTap();
          onClose();
        }}
        className="w-7 h-7 rounded-lg bg-red-500/12 hover:bg-red-500/22 text-red-700 dark:text-red-300 flex items-center justify-center transition cursor-pointer shrink-0 ml-0.5"
        title={language === 'pb' ? 'ਸਵੈ-ਸਕ੍ਰੋਲ ਬੰਦ ਕਰੋ' : language === 'en' ? 'Stop Auto-Scroll' : 'स्वतः स्क्रॉल बंद करें'}
        aria-label="Close Auto-Scroll bar"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
