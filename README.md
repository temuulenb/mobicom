# MobicomApp - React Native Mobile Application

A modern React Native mobile application built with TypeScript, featuring a clean architecture and essential mobile development tools.

## 🚀 Features

- **Cross-platform**: Runs on both iOS and Android
- **TypeScript**: Full TypeScript support for better development experience
- **Modern UI**: Clean and responsive user interface
- **Navigation Ready**: Pre-configured with React Navigation
- **Component Library**: Reusable UI components
- **Hot Reloading**: Fast development with instant feedback

## 📱 Screenshots

The app includes a beautiful welcome screen with:
- Welcome message and branding
- Interactive buttons
- Feature highlights
- Modern card-based design

## 🛠️ Tech Stack

- **React Native** 0.81.4
- **TypeScript** 5.8.3
- **React Navigation** 6.x
- **React Native Vector Icons**
- **React Native Safe Area Context**
- **React Native Gesture Handler**

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (>= 20.0.0)
- **npm** or **yarn**
- **React Native CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **Java Development Kit (JDK)** 17

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd MobicomApp
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# OR using yarn
yarn install
```

### 3. iOS Setup (macOS only)

```bash
cd ios && pod install && cd ..
```

### 4. Start the Metro Bundler

```bash
# Using npm
npm start

# OR using yarn
yarn start
```

### 5. Run the Application

#### For Android

```bash
# Using npm
npm run android

# OR using yarn
yarn android
```

#### For iOS

```bash
# Using npm
npm run ios

# OR using yarn
yarn ios
```

## 📁 Project Structure

```
MobicomApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   └── Button.tsx
│   ├── screens/            # Screen components
│   │   └── HomeScreen.tsx
│   ├── navigation/         # Navigation configuration
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   └── utils/             # Utility functions
├── android/               # Android-specific code
├── ios/                   # iOS-specific code
├── App.tsx               # Main application component
└── package.json          # Dependencies and scripts
```

## 🎨 Available Scripts

- `npm start` - Start the Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## 🔧 Development

### Adding New Screens

1. Create a new screen component in `src/screens/`
2. Add navigation configuration in `src/navigation/`
3. Update the navigation stack

### Adding New Components

1. Create component files in `src/components/`
2. Export from the components directory
3. Import and use in your screens

### Styling

The app uses React Native's StyleSheet for styling. Follow these guidelines:

- Use consistent color palette
- Implement responsive design
- Follow platform-specific design guidelines

## 📦 Dependencies

### Core Dependencies

- `react` - React library
- `react-native` - React Native framework
- `@react-navigation/native` - Navigation library
- `react-native-vector-icons` - Icon library
- `react-native-safe-area-context` - Safe area handling

### Development Dependencies

- `typescript` - TypeScript support
- `eslint` - Code linting
- `prettier` - Code formatting
- `jest` - Testing framework

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx react-native start --reset-cache`
2. **iOS build issues**: Clean and rebuild with `cd ios && xcodebuild clean && cd ..`
3. **Android build issues**: Clean gradle with `cd android && ./gradlew clean && cd ..`

### Environment Setup

If you encounter environment issues, refer to the [React Native Environment Setup Guide](https://reactnative.dev/docs/environment-setup).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you have any questions or need help, please:

1. Check the [React Native documentation](https://reactnative.dev/docs/getting-started)
2. Search existing issues in the repository
3. Create a new issue with detailed information

## 🎯 Roadmap

- [ ] Add authentication flow
- [ ] Implement state management (Redux/Context)
- [ ] Add more screens and navigation
- [ ] Implement API integration
- [ ] Add push notifications
- [ ] Add offline support
- [ ] Implement dark mode
- [ ] Add unit and integration tests

---

**Happy coding!** 🎉