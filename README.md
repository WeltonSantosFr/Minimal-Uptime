# Minimal Uptime

A lightweight, desktop-based uptime monitor built to track your APIs and websites. 

## Features
* Add single or multiple URLs to monitor at custom minute intervals.
* Real-time online/offline status checks.
* Background execution with a dynamic system tray icon:
  * 🟢 **Green icon:** All monitored URLs are online.
  * 🔴 **Red icon:** One or more URLs are offline.

## Tech Stack
* **Frontend:** React, TypeScript
* **Desktop Core:** Tauri, Rust
* **Database:** SQLite

## How to Run Locally

### Prerequisites
Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/)
* [Rust](https://www.rust-lang.org/tools/install)
* OS-specific dependencies for Tauri (check the [Tauri prerequisites guide](https://v2.tauri.app/start/prerequisites/))

### Installation

1. Clone the repository:
```bash
git clone [https://github.com/weltonsantosfr/minimal-uptime.git](https://github.com/weltonsantosfr/minimal-uptime.git)
cd minimal-uptime
```
2. Install the frontend dependencies:
```bash
npm install
```
3. Run the application in development mode:
```bash
npm run tauri dev
```

### Build for Production
To build the executable for your operating system, run:
```bash
npm run tauri build
```
