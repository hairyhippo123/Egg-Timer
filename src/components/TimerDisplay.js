import React from 'react';
import './TimerDisplay.css';

const TimerDisplay = ({ timeLeft, isPaused, progress }) => {
  return (
    <div className="timer-display">
      <div className="timer-text">
        <span className="time">{timeLeft}</span>
        <span className="status">
          {isPaused ? '⏸️ Paused' : '🍳 Cooking'}
        </span>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default TimerDisplay;
