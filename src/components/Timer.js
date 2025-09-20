import React from 'react';
import { useTimer } from '../hooks/useTimer';
import { playCompletionSound } from '../utils/soundEffects';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';
import './Timer.css';

const Timer = ({ duration, label, onComplete, onReset }) => {
  const handleComplete = () => {
    playCompletionSound();
    onComplete();
  };

  const {
    formattedTime,
    isPaused,
    progress,
    togglePause,
    reset: resetTimer,
    start
  } = useTimer(duration, handleComplete);

  // Start the timer when component mounts
  React.useEffect(() => {
    start();
  }, [start]);

  const handleReset = () => {
    resetTimer();
    onReset();
  };

  return (
    <div className="timer-container">
      <div className="timer-header">
        <h2>{label} Egg 🍳</h2>
        <span className="timer-emoji">🥚</span>
      </div>

      <TimerDisplay 
        timeLeft={formattedTime}
        isPaused={isPaused}
        progress={progress}
      />

      <TimerControls 
        isPaused={isPaused}
        onTogglePause={togglePause}
        onReset={handleReset}
      />

      <div className="timer-info">
        <p>🍳 Your egg is cooking... 🍳</p>
        <p className="progress-text">
          {Math.round(progress)}% complete! ✨
        </p>
      </div>
    </div>
  );
};

export default Timer;
