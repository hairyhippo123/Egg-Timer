# 🥚 Egg Timer

A beautiful React application for timing your boiled eggs perfectly! Choose between soft (5 minutes), medium (7 minutes), or hard (10 minutes) boiled eggs.

## Features

- **Three Cooking Options**: Soft (5 min), Medium (7 min), Hard (10 min)
- **Beautiful UI**: Modern gradient design with smooth animations
- **Visual Progress**: Circular progress indicator showing cooking progress
- **Interactive Controls**: Pause, resume, and reset functionality
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Completion Alert**: Notifies you when your egg is ready!

## Getting Started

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

## How to Use

1. **Choose Your Egg Style**: Click on one of the three options (Soft, Medium, or Hard)
2. **Watch the Timer**: The circular progress indicator shows cooking progress
3. **Control the Timer**: Use pause/resume and reset buttons as needed
4. **Get Notified**: You'll receive an alert when your egg is ready!

## Technology Stack

- **React 18** - Frontend framework
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler
- **CSS3** - Modern styling with gradients and animations

## Project Structure

```
src/
├── components/
│   └── Timer.js          # Timer component with countdown logic
├── App.js                # Main application component
├── App.css               # Application styles
└── index.js              # Application entry point

public/
└── index.html            # HTML template

webpack.config.js         # Webpack configuration
package.json              # Project dependencies and scripts
```

## Customization

You can easily modify the cooking times by editing the `eggOptions` array in `src/App.js`:

```javascript
const eggOptions = [
  { id: 'soft', label: 'Soft Boiled', duration: 5 * 60 },     // 5 minutes
  { id: 'medium', label: 'Medium Boiled', duration: 7 * 60 }, // 7 minutes
  { id: 'hard', label: 'Hard Boiled', duration: 10 * 60 }     // 10 minutes
];
```

## License

MIT License - feel free to use this project for personal or commercial purposes!
