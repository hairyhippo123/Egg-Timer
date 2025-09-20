import { useState, useEffect, useRef, useCallback } from 'react';
import { TIMER_STATES } from '../constants/eggOptions';

export const useTimer = (duration, onComplete) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [state, setState] = useState(TIMER_STATES.IDLE);
  const intervalRef = useRef(null);

  const start = useCallback(() => {
    setState(TIMER_STATES.RUNNING);
  }, []);

  const pause = useCallback(() => {
    setState(TIMER_STATES.PAUSED);
  }, []);

  const resume = useCallback(() => {
    setState(TIMER_STATES.RUNNING);
  }, []);

  const reset = useCallback(() => {
    setTimeLeft(duration);
    setState(TIMER_STATES.IDLE);
  }, [duration]);

  const togglePause = useCallback(() => {
    if (state === TIMER_STATES.RUNNING) {
      pause();
    } else if (state === TIMER_STATES.PAUSED) {
      resume();
    }
  }, [state, pause, resume]);

  useEffect(() => {
    if (state === TIMER_STATES.RUNNING && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setState(TIMER_STATES.COMPLETED);
            onComplete();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [state, timeLeft, onComplete]);

  const getProgressPercentage = useCallback(() => {
    return ((duration - timeLeft) / duration) * 100;
  }, [duration, timeLeft]);

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return {
    timeLeft,
    state,
    isRunning: state === TIMER_STATES.RUNNING,
    isPaused: state === TIMER_STATES.PAUSED,
    isCompleted: state === TIMER_STATES.COMPLETED,
    progress: getProgressPercentage(),
    formattedTime: formatTime(timeLeft),
    start,
    pause,
    resume,
    reset,
    togglePause
  };
};
