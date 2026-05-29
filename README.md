# BusinessApp

Production-grade React Native app for Indian MSMEs (Gujarat-first), built with TypeScript, offline-first storage, Firebase, and a modular feature architecture.

## Tech stack

| Layer        | Libraries                                              |
| ------------ | ------------------------------------------------------ |
| Core         | React Native **0.85.3**, React 19, TypeScript (strict) |
| Navigation   | React Navigation (native stack + bottom tabs)          |
| State        | Zustand                                                |
| Server state | TanStack Query                                         |
| UI           | NativeWind 4 + Tailwind CSS                            |
| Forms        | React Hook Form + Zod                                  |
| Storage      | MMKV, SQLite                                           |
| Backend      | Firebase Auth, Firestore, Storage, FCM                 |
| i18n         | i18next (English + Gujarati)                           |
| Tooling      | ESLint, Prettier, Husky, lint-staged, commitlint       |

## Requirements

- **Node.js** ≥ 22.11
- **pnpm** ≥ 9 (`corepack enable` or [install pnpm](https://pnpm.io/installation))
- **Xcode** 16+ (macOS, iOS)
- **Android Studio** Ladybug+ with SDK **36**
- **JDK** 17+
- **Ruby** + Bundler (iOS CocoaPods)
- **Firebase** project with Phone Auth enabled

## Quick start

```bash
cd ~/Documents/BusinessApp
pnpm install
cp .env.example .env   # or use .env.development
```

### Android

```bash
pnpm android
# or
cd android && ./gradlew assembleDebug
```

### iOS

```bash
cd ios && bundle install && bundle exec pod install && cd ..
pnpm ios
```

Open `ios/BusinessApp.xcworkspace` in Xcode (not `.xcodeproj`).

> **Note:** If Xcode reports a missing iOS platform, install the matching runtime under **Xcode → Settings → Components**.

## Environment

| File               | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `.env.development` | Local dev defaults                         |
| `.env.production`  | Production values                          |
| `.env`             | Active env (gitignored; copy from example) |

Variables are read via `react-native-config` in `src/app/config/env.ts`.

## Firebase setup

1. Create a Firebase project and enable **Phone Authentication**.
2. Replace placeholder configs:
   - `android/app/google-services.json`
   - `ios/BusinessApp/GoogleService-Info.plist`
3. Add your Android SHA-1/SHA-256 in Firebase Console.
4. For FCM, upload APNs key in Firebase → Cloud Messaging.

## Project structure

```
src/
├── app/           # Cross-cutting: navigation, theme, i18n, config, DB, services
├── shared/        # Reusable UI, layouts, forms
└── features/      # auth, splash, dashboard, customers, billing
```

### Architecture principles

- **Feature modules** own screens, hooks, stores, and APIs.
- **Offline-first:** MMKV for fast key-value; SQLite for relational data; `BaseRepository` + `syncService` ready for sync.
- **AI-ready:** `aiService` abstraction for future LLM integrations without coupling features to vendors.
- **Typed navigation:** `RootStackParamList` in `src/app/types/navigation.ts`.

## Features (initial)

| Module    | Description                               |
| --------- | ----------------------------------------- |
| Splash    | Animated boot + DB init + auth routing    |
| Auth      | Mobile OTP (Firebase + dev mock fallback) |
| Dashboard | Sales / customers / pending payment cards |
| Customers | List + add/edit (mock data)               |
| Billing   | Invoice list + create invoice scaffold    |

## Localization

- English: `src/app/localization/locales/en.json`
- Gujarati: `src/app/localization/locales/gu.json`

```ts
import { useLocale } from '@app/hooks/useLocale';

const { t, setLocale } = useLocale();
setLocale('gu');
```

## Scripts

| Script           | Description               |
| ---------------- | ------------------------- |
| `pnpm start`     | Metro bundler             |
| `pnpm android`   | Run on Android            |
| `pnpm ios`       | Run on iOS                |
| `pnpm lint`      | ESLint                    |
| `pnpm lint:fix`  | ESLint with autofix       |
| `pnpm format`    | Prettier write            |
| `pnpm typecheck` | `tsc --noEmit`            |
| `pnpm test`      | Jest                      |
| `pnpm pods`      | `pod install` via Bundler |

## Path aliases

| Alias         | Path             |
| ------------- | ---------------- |
| `@/*`         | `src/*`          |
| `@app/*`      | `src/app/*`      |
| `@shared/*`   | `src/shared/*`   |
| `@features/*` | `src/features/*` |

## Code quality

- **Husky** pre-commit: lint-staged (ESLint + Prettier)
- **commitlint**: conventional commits
- **TypeScript**: `strict` mode enabled

## Platform targets

| Platform                   | Target |
| -------------------------- | ------ |
| Android min SDK            | 24     |
| Android compile/target SDK | 36     |
| iOS deployment target      | 15.1   |
| JS engine                  | Hermes |

## Build status

- **Android:** `assembleDebug` verified
- **iOS:** CocoaPods integrated (89 pods); build requires matching Xcode iOS simulator runtime

## pnpm notes

- `packageManager` field pins pnpm **11.4.0**
- `react-native-sqlite-storage` is patched for Gradle 9 (`jcenter` → `mavenCentral`)
- Extra hoisted deps: `@react-native/gradle-plugin`, `@react-native/codegen`

## License

Private — BusinessApp MSME platform.
