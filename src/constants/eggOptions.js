export const EGG_OPTIONS = [
  { 
    id: 'soft', 
    label: '🥚 Soft Boiled', 
    duration: 5 * 60, // 5 minutes in seconds
    color: '#ff9a9e',
    description: 'Perfect for dipping toast soldiers!'
  },
  { 
    id: 'medium', 
    label: '🥚 Medium Boiled', 
    duration: 7 * 60, // 7 minutes in seconds
    color: '#a8edea',
    description: 'Great balance of firm white and runny yolk!'
  },
  { 
    id: 'hard', 
    label: '🥚 Hard Boiled', 
    duration: 10 * 60, // 10 minutes in seconds
    color: '#ffd93d',
    description: 'Firm and perfect for salads!'
  }
];

export const TIMER_STATES = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused',
  COMPLETED: 'completed'
};

export const SOUND_NOTES = {
  SELECTION: [440, 554.37], // A4, C#5
  COMPLETION: [523.25, 659.25, 783.99, 1046.50] // C5, E5, G5, C6
};
