import React, { useState } from 'react';
import Timer from './components/Timer';
import EggOptionButton from './components/EggOptionButton';
import { EGG_OPTIONS } from './constants/eggOptions';
import './App.css';

function App() {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isTimerActive, setIsTimerActive] = useState(false);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setIsTimerActive(true);
  };

  const handleTimerComplete = () => {
    setIsTimerActive(false);
    setSelectedOption(null);
    alert(`🎉🎉 Your ${selectedOption.label.toLowerCase()} egg is ready! 🎉🎉\n\nEnjoy your perfectly cooked egg! 🍳✨`);
  };

  const handleReset = () => {
    setIsTimerActive(false);
    setSelectedOption(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🥚✨ Egg Timer ✨🥚</h1>
        <p>🎯 Choose your preferred cooking style! 🎯</p>
      </header>

      <main className="app-main">
        <div className="sparkle"></div>
        <div className="sparkle"></div>
        <div className="sparkle"></div>
        <div className="sparkle"></div>
        {!isTimerActive ? (
          <div className="menu">
            <h2>🍳 How do you like your eggs? 🍳</h2>
            <div className="egg-options">
              {EGG_OPTIONS.map((option) => (
                <EggOptionButton
                  key={option.id}
                  option={option}
                  onClick={handleOptionSelect}
                />
              ))}
            </div>
          </div>
        ) : (
          <Timer
            duration={selectedOption.duration}
            label={selectedOption.label}
            onComplete={handleTimerComplete}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;
