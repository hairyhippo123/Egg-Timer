# 🥚✨ Egg Timer ✨🥚

A beautiful, cute, and interactive React application for timing your boiled eggs perfectly! Choose between soft (5 minutes), medium (7 minutes), or hard (10 minutes) boiled eggs with adorable animations and sound effects.

## 📸 Screenshots

### Main Menu
![Main Menu](./screenshots/main-menu.png)
*The adorable main menu with three cute egg options and floating animations*

### Timer in Action
![Timer Running](./screenshots/timer-running.png)
*Timer actively counting down with progress bar and colorful controls*

### Timer Paused
![Timer Paused](./screenshots/timer-paused.png)
*Timer in paused state showing the resume button*

### Completion Screen
![Completion Screen](./screenshots/completion-screen.png)
*Beautiful celebration screen with confetti and options to cook another egg or return to menu*

### Mobile View
![Mobile View](./screenshots/mobile-view.png)
*Responsive design on mobile devices*

---

**📝 Note**: Replace the placeholder image paths above with your actual screenshot files. Make sure to save your screenshots in the `screenshots/` folder with the exact filenames shown.

## ✨ Features

- **🥚 Three Cooking Options**: Soft (5 min), Medium (7 min), Hard (10 min)
- **🎨 Adorable UI**: Cute pastel colors, Comic Sans font, and playful animations
- **📊 Visual Progress**: Linear progress bar with gradient colors
- **🎮 Interactive Controls**: Pause, resume, and reset functionality
- **📱 Responsive Design**: Works perfectly on desktop and mobile devices
- **🔊 Sound Effects**: Cute audio feedback for interactions and completion
- **✨ Animations**: Bouncing emojis, floating elements, and smooth transitions
- **🎯 Accessibility**: ARIA labels and keyboard navigation support

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎯 How to Use

1. **Choose Your Egg Style**: Click on one of the three adorable options (Soft, Medium, or Hard)
2. **Watch the Timer**: The progress bar shows cooking progress with cute animations
3. **Control the Timer**: Use the colorful pause/resume and reset buttons
4. **Get Notified**: You'll receive a celebration alert with sound when your egg is ready!

## 🛠️ Technology Stack

- **React 18** - Frontend framework with hooks
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler
- **CSS3** - Modern styling with gradients, animations, and cute effects
- **Web Audio API** - Sound effects and notifications

## 📁 Project Structure

```
EggTimer/
├── public/
│   └── index.html              # HTML template with loading screen
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── EggOptionButton.js  # Egg selection button component
│   │   ├── EggOptionButton.css # Button styling
│   │   ├── Timer.js            # Main timer container
│   │   ├── Timer.css           # Timer container styling
│   │   ├── TimerDisplay.js     # Timer display component
│   │   ├── TimerDisplay.css    # Display styling
│   │   ├── TimerControls.js    # Control buttons component
│   │   └── TimerControls.css   # Controls styling
│   ├── constants/
│   │   └── eggOptions.js       # App configuration and constants
│   ├── hooks/
│   │   └── useTimer.js         # Custom timer hook
│   ├── utils/
│   │   └── soundEffects.js     # Audio utility functions
│   ├── App.js                  # Main application component
│   ├── App.css                 # Global styles and animations
│   └── index.js                # Application entry point
├── .gitignore                  # Git ignore rules
├── package.json                # Project dependencies and scripts
├── webpack.config.js           # Webpack configuration
└── README.md                   # Project documentation
```

## 🎨 Design Features

- **🌈 Color Palette**: Soft pastels with gradient effects
- **🎭 Typography**: Comic Sans MS for that playful, cute feel
- **✨ Animations**: Bouncing, floating, and pulsing effects
- **🎵 Audio**: Musical selection sounds and completion chimes
- **📱 Responsive**: Mobile-first design with touch-friendly controls

## ⚙️ Customization

### Adding New Egg Types

Edit `src/constants/eggOptions.js`:

```javascript
export const EGG_OPTIONS = [
  { 
    id: 'soft', 
    label: '🥚 Soft Boiled', 
    duration: 5 * 60,
    color: '#ff9a9e',
    description: 'Perfect for dipping toast soldiers!'
  },
  // Add your custom egg type here
  { 
    id: 'custom', 
    label: '🥚 Custom Style', 
    duration: 8 * 60,
    color: '#your-color',
    description: 'Your custom description!'
  }
];
```

### Modifying Timer Behavior

The timer logic is in `src/hooks/useTimer.js` - you can customize:
- Timer states and transitions
- Progress calculation
- Time formatting
- Completion handling

### Styling Changes

Each component has its own CSS file for easy customization:
- `src/App.css` - Global styles and animations
- `src/components/*.css` - Component-specific styles

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes!

## 🙏 Acknowledgments

- Inspired by the need for perfectly cooked eggs
- Built with love and lots of cute emojis
- Special thanks to the React community for amazing tools and resources

---

*Made with 🥚 and ✨ for egg lovers everywhere!*
