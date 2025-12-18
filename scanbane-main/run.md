# How to Run Cygnil

This guide outlines the steps to run ScanBane on various platforms including Web, Mobile (Android/iOS), and Desktop.

## Prerequisites

Ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v20 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- [PostgreSQL](https://www.postgresql.org/) (or a cloud provider like Neon/Supabase)

## 1. Environment Setup

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and provide your database credentials (`DATABASE_URL`) and other required API keys.

## 2. Database Setup

ScanBane uses Drizzle ORM. You need to push the schema to your database and seed it with initial data.

1. **Push Schema**:
   ```bash
   npm run db:push
   ```
2. **Seed Data**:
   ```bash
   npm run db:seed
   ```

## 3. Web Application

The web application is the core of ScanBane. It serves both the frontend (React) and the backend (Express).

### Development Mode
To run the application in development mode with hot-reloading:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Access the app at `http://localhost:5000`.

### Production Mode
To build and run for production:

1. Build the frontend and backend:
   ```bash
   npm run build
   ```
2. Start the production server:
   ```bash
   npm start
   ```

## 4. Mobile Application (Android & iOS)

The mobile app is built with **Expo** (React Native).

1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
   *   **Android**: Press `a` in the terminal (requires Android Studio/Emulator or Expo Go app on device).
   *   **iOS**: Press `i` in the terminal (requires Xcode/Simulator or Expo Go app on device).
   *   **Physical Device**: Scan the QR code with the Expo Go app (Android) or Camera app (iOS).

## 5. Desktop Application

The desktop app is built with **Electron**.

1. Navigate to the desktop directory:
   ```bash
   cd desktop
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```
   This will launch the desktop window.

### Building for Desktop
To build a standalone executable (e.g., .exe, .dmg):

```bash
npm run build
```
*Note: Check `desktop/package.json` for platform-specific build scripts like `build:win`, `build:mac`, and `build:linux`.*

## Permissions & Architectures

To ensure full access for interception and scanning capabilities, the following configurations have been applied:

### Mobile (Android/iOS)
The `mobile/app.json` has been updated to request:
- **Android**:
    - `MANAGE_EXTERNAL_STORAGE`: Allows **Interception of all files** (Downloads, Documents, etc.).
    - `PACKAGE_USAGE_STATS`: Allows **App Monitoring** (detecting when other apps are launched).
    - `SYSTEM_ALERT_WINDOW`: Enables a **security overlay** on top of other apps.
    - `RECEIVE_SMS`, `READ_CALL_LOG`: For scam detection.
- **iOS**: `NSCameraUsageDescription`, `NSPhotoLibraryUsageDescription` added to `Info.plist`. Note that iOS restricts background interception; this app uses standard available APIs.

### Desktop (Windows/Mac/Linux)
The `desktop/package.json` is configured to build:
- **macOS**: Universal binaries with Entitlements for **User Selected Files** and **Downloads Folder** access (Critical for interception).
- **Windows/Linux**: Full file system access via Electron.

### Interception Features
- **File Watcher**: The Desktop app now automatically watches the **Downloads** folder for new files and triggers a scan.
- **App Monitor**: usage stats permissions allow the Android app to detect running applications.

### Bug Fixes
- **Desktop**: A crash in the Clipboard Scanner module (`desktop/main.js`) has been fixed to ensure smooth operation on all desktop OSs.


and interception to all apps and downloaded files from web or any other platform in mobile and desktop