import React from 'react';
import './TimerControls.css';

const TimerControls = ({ isPaused, onTogglePause, onReset }) => {
  return (
    <div className="timer-controls">
      <button 
        className="control-btn pause-resume"
        onClick={onTogglePause}
        aria-label={isPaused ? 'Resume timer' : 'Pause timer'}
      >
        {isPaused ? '▶️ Resume Cooking!' : '⏸️ Pause Timer!'}
      </button>
      <button 
        className="control-btn reset"
        onClick={onReset}
        aria-label="Reset timer"
      >
        🔄 Start Over!
      </button>
    </div>
  );
};

export default TimerControls;
