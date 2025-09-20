import React from 'react';
import { playSelectionSound } from '../utils/soundEffects';
import './EggOptionButton.css';

const EggOptionButton = ({ option, onClick }) => {
  const handleClick = () => {
    playSelectionSound();
    onClick(option);
  };

  return (
    <button
      className={`egg-option ${option.id}`}
      onClick={handleClick}
      aria-label={`Select ${option.label}`}
    >
      <span className="egg-emoji">🥚</span>
      <div className="option-content">
        <span className="option-label">{option.label}</span>
        <span className="option-description">{option.description}</span>
      </div>
      <span className="duration">{option.duration / 60} min</span>
    </button>
  );
};

export default EggOptionButton;
