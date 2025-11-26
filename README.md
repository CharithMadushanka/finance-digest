# Finance Digest

A React Native mobile application built with Expo that provides financial market news with secure PIN-based authentication.

## Features

- **User Authentication**: Secure 4-digit PIN-based authentication system
- **Market News Feed**: Financial news from Finnhub API
- **User Onboarding**: Signup flow with PIN setup and confirmation
- **News Display**: Clean card-based interface for browsing financial news

## Authentication

The app uses a local PIN-based authentication system:

- **First Launch**: Users go through a signup flow (Signup → Set PIN → Confirm PIN)
- **Subsequent Launches**: Users are prompted to enter their 4-digit PIN to access the app
- **Storage**: PINs are securely stored locally using AsyncStorage
- **Validation**: PIN verification happens on-device before granting access to the news feed

## Folder Structure

```
finance-digest/
├── src/
│   ├── App.tsx                 # Main app component with route initialization
│   ├── assets/                 # Fonts and images
│   │   ├── fonts/
│   │   └── images/
│   ├── components/             # Reusable components
│   │   ├── NewsCard/          # News article card component
│   │   ├── SetPinForm/        # PIN input form component
│   │   ├── SignupForm/        # User signup form component
│   │   └── ui/                # UI components (PageContainer, PageHeader, etc.)
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAuth.ts         # Authentication logic
│   │   ├── useMarketNews.ts   # Market news API integration
│   │   ├── useTypedNavigation.ts
│   │   └── useTypedRoute.ts
│   ├── navigation/            # Navigation configuration
│   │   ├── index.tsx         # Navigation setup
│   │   └── screens/          # Screen components
│   │       ├── Signup.tsx
│   │       ├── SetPin.tsx
│   │       ├── ConfirmPin.tsx
│   │       ├── Login.tsx
│   │       └── NewsFeed.tsx
│   └── types.d.ts            # TypeScript type definitions
├── app.json                   # Expo configuration
├── eas.json                   # EAS Build configuration
├── package.json
└── tsconfig.json
```

## Getting Started

1. Install dependencies:

   ```sh
   npm install
   ```

2. Start the development server:

   ```sh
   npx expo start
   ```

3. Run on your preferred platform:
   ```sh
   npm run ios      # iOS simulator
   npm run android  # Android emulator
   npm run web      # Web browser
   ```

## Tech Stack

- **React Native** with **Expo**
- **TypeScript**
- **React Navigation** (Native Stack Navigator)
- **AsyncStorage** for local data persistence
- **Axios** for API calls
- **Finnhub API** for market news
