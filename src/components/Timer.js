import React from 'react';
import { useTimer } from '../hooks/useTimer';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';
import CompletionScreen from './CompletionScreen';
import './Timer.css';

const Timer = ({ duration, label, onComplete, onReset }) => {
  const [showCompletion, setShowCompletion] = React.useState(false);
  const [eggType, setEggType] = React.useState('');

  const handleComplete = () => {
    setEggType(label.toLowerCase().replace('🥚 ', '').replace(' boiled', ''));
    setShowCompletion(true);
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
    setShowCompletion(false);
    onReset();
  };

  const handleStartNew = () => {
    setShowCompletion(false);
    resetTimer();
    // Timer will restart automatically due to useEffect
  };

  const handleBackToMenu = () => {
    setShowCompletion(false);
    onComplete();
  };

  if (showCompletion) {
    return (
      <CompletionScreen
        eggType={eggType}
        onStartNew={handleStartNew}
        onBackToMenu={handleBackToMenu}
      />
    );
  }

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
