# Math Alarm App 🎯

A React Native application that helps you wake up by solving math problems to stop/snooze the alarm. Built with Expo for cross-platform compatibility (iOS and Android).

## Features

- ⏰ Set alarms with customizable difficulty levels
- 🧮 Solve math problems to turn off alarms
- 📊 Multiple difficulty levels: Easy, Medium, and Hard
- 🔊 Audio notifications and sound support
- 📱 Works on both iOS and Android
- 🎨 Modern and intuitive UI

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app installed on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) or [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. Navigate to the app directory:
```bash
cd app
```

2. Install dependencies:
```bash
npm install
```

3. Start the Expo development server:
```bash
npm start
```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

### Running on Different Platforms

```bash
# Start Expo
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

## Project Structure

```
app/
├── src/
│   ├── assets/          # Static files (icons, sounds)
│   ├── components/      # Reusable UI components
│   ├── config/          # Configuration files
│   ├── logic/           # Business logic
│   ├── navigation/      # Navigation setup
│   └── screens/         # Screen components
├── App.js              # Main entry point
└── package.json        # Dependencies
```

## Key Components

### Screens
- **AlarmListScreen**: View and manage all set alarms
- **SetAlarmScreen**: Create new alarms with difficulty selection
- **SolveMathScreen**: Solve math problems when alarm triggers

### Logic
- **alarmScheduler.js**: Handles alarm notifications and scheduling
- **audioManager.js**: Manages alarm sounds
- **mathGenerator.js**: Generates math problems based on difficulty

### Configuration
- **difficultyConfig.js**: Defines difficulty levels and their parameters

## Difficulty Levels

- **Easy**: Addition and subtraction (1-20)
- **Medium**: Addition, subtraction, and multiplication (1-50)
- **Hard**: All operations including division (1-100)

## How It Works

1. Set an alarm with your preferred difficulty level
2. When the alarm goes off, you need to solve a math problem
3. Enter the correct answer to stop the alarm
4. Keep your brain sharp while waking up!

## Adding Custom Alarm Sounds

Place your MP3 or WAV files in `src/assets/tunes/` and reference them in the alarm configuration.

## Development

To modify or extend the app:

1. Edit screen components in `src/screens/`
2. Update logic in `src/logic/`
3. Adjust difficulty settings in `src/config/difficultyConfig.js`
4. Add custom components in `src/components/`

## License

MIT

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
