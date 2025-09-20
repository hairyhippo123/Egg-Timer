import React from 'react';
import { playCompletionSound } from '../utils/soundEffects';
import './CompletionScreen.css';

const CompletionScreen = ({ eggType, onStartNew, onBackToMenu }) => {
  React.useEffect(() => {
    playCompletionSound();
  }, []);

  const getCelebrationMessage = () => {
    switch (eggType) {
      case 'soft':
        return "Perfect for dipping toast soldiers! 🍞";
      case 'medium':
        return "Great balance of firm white and runny yolk! 🥄";
      case 'hard':
        return "Firm and perfect for salads! 🥗";
      default:
        return "Your egg is perfectly cooked! 🎉";
    }
  };

  const getEggEmoji = () => {
    switch (eggType) {
      case 'soft':
        return "🥚";
      case 'medium':
        return "🥚";
      case 'hard':
        return "🥚";
      default:
        return "🥚";
    }
  };

  return (
    <div className="completion-screen">
      <div className="completion-container">
        <div className="celebration-animation">
          <div className="confetti confetti-1"></div>
          <div className="confetti confetti-2"></div>
          <div className="confetti confetti-3"></div>
          <div className="confetti confetti-4"></div>
          <div className="confetti confetti-5"></div>
          <div className="confetti confetti-6"></div>
        </div>
        
        <div className="completion-content">
          <div className="egg-celebration">
            <span className="big-egg">{getEggEmoji()}</span>
            <div className="sparkles">
              <span className="sparkle sparkle-1">✨</span>
              <span className="sparkle sparkle-2">✨</span>
              <span className="sparkle sparkle-3">✨</span>
              <span className="sparkle sparkle-4">✨</span>
            </div>
          </div>
          
          <h1 className="completion-title">
            🎉 Congratulations! 🎉
          </h1>
          
          <h2 className="egg-type">
            Your {eggType} boiled egg is ready!
          </h2>
          
          <p className="completion-message">
            {getCelebrationMessage()}
          </p>
          
          <div className="completion-actions">
            <button 
              className="action-btn start-new"
              onClick={onStartNew}
            >
              🥚 Cook Another Egg
            </button>
            <button 
              className="action-btn back-menu"
              onClick={onBackToMenu}
            >
              🏠 Back to Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompletionScreen;
