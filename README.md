# Sikarugirkey ⌨️

**Sikarugirkey** is a macOS-exclusive utility application built with Tauri v2 and React. It provides a Spotlight-like interface for quick text entry and clipboard operations.

## ✨ Features

- **Spotlight-like UI**: A minimal, centered, floating bar that sits on top of other windows.
- **Global Shortcut**: Toggle the visibility of the app instantly using `Option + I` (Alt + I).
- **Clipboard Integration**: Type your text and hit `Enter` to automatically copy it to your clipboard and hide the window.
- **Focus Management**: Automatically captures focus when invoked and gracefully hides when dismissed.
- **Keyboard Navigation**: Press `Esc` to quickly dismiss the window without copying.

## 🛠️ Tech Stack

- **[Tauri v2](https://v2.tauri.app/)**: For a lightweight, secure, and performant desktop application.
- **[React 19](https://react.dev/)**: For building the user interface.
- **[TypeScript](https://www.typescriptlang.org/)**: For type-safe development.
- **[Vite](https://vitejs.dev/)**: For fast build tooling.
- **[Rust](https://www.rust-lang.org/)**: Powering the backend logic and system integrations.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **macOS**: This app is designed specifically for macOS (utilizes `macOSPrivateApi`).
- **Node.js** (v18 or later recommended)
- **Rust** (Stable) & Cargo

## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/sikarugirkey.git
    cd sikarugirkey
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run in development mode:**
    ```bash
    npm run tauri dev
    ```
    To toggle the window in dev mode, use the global shortcut `Option + I`.

## 📦 Building for Production

To create a release build/bundle for macOS:

```bash
npm run tauri build
```

The output application will be located in `src-tauri/target/release/bundle/macos/`.

## ⌨️ Usage

1.  Press `Option + I` to open the Sikarugirkey bar.
2.  Type the text you want to use.
3.  Press `Enter` to copy the text to your clipboard and hide the bar.
    *   *Note: If you press `Esc`, the bar hides without copying.*

## 📄 License

[MIT](LICENSE)
