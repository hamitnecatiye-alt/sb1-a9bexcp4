import { useState, useEffect, useCallback, useRef } from 'react';
import { useSettings } from '@/hooks/useSettings';
import { useUpdateSettings } from '@/hooks/useSettings';
import { playSound } from '@/lib/sounds';
import { Play, Pause, RotateCcw, Minus, Plus, Volume2, VolumeX } from 'lucide-react';

export function FocusTimer() {
  const { data: settings } = useSettings();
  const updateSettings = useUpdateSettings();
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [totalTime, setTotalTime] = useState(25 * 60);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (settings) {
      const total = settings.timerMinutes * 60;
      setTotalTime(total);
      setTimeLeft(total);
      setSoundEnabled(settings.soundEnabled);
    }
  }, [settings]);

  const handleTimerEnd = useCallback(() => {
    setIsRunning(false);
    if (soundEnabled && settings) {
      playSound(settings.timerSound);
    }
    const total = (settings?.timerMinutes || 25) * 60;
    setTimeLeft(total);
    setTotalTime(total);
    setTimeout(() => {
      setIsRunning(true);
    }, 1500);
  }, [soundEnabled, settings]);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      handleTimerEnd();
    }
  }, [timeLeft, isRunning, handleTimerEnd]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    const total = (settings?.timerMinutes || 25) * 60;
    setTimeLeft(total);
    setTotalTime(total);
  };

  const adjustMinutes = (delta: number) => {
    if (isRunning) return;
    const currentMinutes = Math.round(timeLeft / 60);
    const newMinutes = Math.max(1, Math.min(120, currentMinutes + delta));
    const newTotal = newMinutes * 60;
    setTimeLeft(newTotal);
    setTotalTime(newTotal);
    updateSettings.mutate({ timerMinutes: newMinutes });
  };

  const toggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    updateSettings.mutate({ soundEnabled: newVal });
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0;

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="bg-parchment-100/90 border border-ink-300 rounded-lg p-2 shadow-[2px_2px_0px_0px_rgba(42,42,42,0.5)]">
      <div className="flex items-center gap-2">
        {/* Circular timer */}
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r={radius} fill="none" stroke="#e0e0e0" strokeWidth="2.5" />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="#484848"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 0.5s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-sketch font-bold text-ink-800">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <button
              onClick={() => adjustMinutes(-5)}
              disabled={isRunning}
              className="w-6 h-6 flex items-center justify-center rounded border border-ink-300 text-ink-600 hover:bg-parchment-200 disabled:opacity-30"
            >
              <Minus size={12} />
            </button>
            <button
              onClick={toggleTimer}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-ink-700 text-parchment-100 hover:bg-ink-600"
            >
              {isRunning ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              onClick={() => adjustMinutes(5)}
              disabled={isRunning}
              className="w-6 h-6 flex items-center justify-center rounded border border-ink-300 text-ink-600 hover:bg-parchment-200 disabled:opacity-30"
            >
              <Plus size={12} />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={resetTimer} className="w-6 h-6 flex items-center justify-center text-ink-400 hover:text-ink-700">
              <RotateCcw size={12} />
            </button>
            <button onClick={toggleSound} className="w-6 h-6 flex items-center justify-center text-ink-400 hover:text-ink-700">
              {soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
