-# MetroX - Delhi Metro Route Planner & Navigation
+# 🚆 MetroX - Delhi Metro Route Planner & Navigation App
-MetroX is a modern, responsive, and offline-first Progressive Web App (PWA) designed to provide seamless navigation, route planning, fare calculation, and real-time station details for the Delhi Metro network.
+
![alt text](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)

+
![alt text](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)

+
![alt text](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)

+
![alt text](https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite&logoColor=white)

+
![alt text](https://img.shields.io/badge/PWA-Supported-5A0FC8?logo=pwa&logoColor=white)

+
![alt text](https://img.shields.io/badge/License-MIT-green.svg)
-## Features
+> MetroX is a high-performance, offline-first Progressive Web App (PWA) designed to provide seamless route planning, instant fare calculation, live GPS nearest station detection, and detailed interchange guidance for the entire Delhi Metro (DMRC) network.
-- Smart Route Planner: Calculates shortest path, transfer stations, and total duration across all Delhi Metro lines.
-- Fare Calculator: Accurately computes normal fares, smart card discount rates, and weekend/holiday concession fares.
-- Live Nearest Station: Uses device geolocation to find the closest metro station automatically.
-- Interactive Network Map: High-resolution zoomable metro map with line filters and station details.
-- First & Last Train Timings: Displays operational schedules for all major terminal stations.
-- Line Breakdown & Filters: Explore stations filtered by metro line (Red, Yellow, Blue, Violet, Pink, Magenta, Airport Express, etc.).
-- Offline First & PWA: Fully installable on iOS and Android with instant offline access and offline data synchronization.
+---
-## Tech Stack
+## ✨ Key Features
-- Framework: React 18 with TypeScript
-- Styling: Tailwind CSS, Lucide Icons, Framer Motion
-- Build Tool: Vite
-- Backend / Persistence: Firebase Firestore & Client-side Storage
-- PWA Support: Web App Manifest, Custom Service Worker, Dynamic PNG & SVG App Icons
+### 🧭 1. Smart Route Planner
+- Shortest & Fastest Routes: Computes optimal paths between any 2 stations across all 300+ Delhi Metro stations.
+- Interchange Guidance: Clear line switching instructions (e.g., Switch from Yellow Line to Blue Line at Rajiv Chowk).
+- Travel Time & Distance: Real-time estimated journey duration and total stations count.
-## Getting Started
+### 💰 2. Fare Calculator & Ticket Pricing
+- Token & Smart Card Fares: Calculates standard token prices and smart card discount rates.
+- Off-Peak & Concession Rates: Displays weekend and off-peak travel discounts automatically.
-1. Install dependencies:
code
Bash
npm install
code
Code
+### 📍 3. Live Nearest Station Detection
+- GPS Location Matching: Uses your mobile/browser geolocation to detect your closest metro station instantly.
+- Distance Indicator: Shows exact physical distance in kilometers to the nearest entry/exit gate.
-2. Start development server:
code
Bash
npm run dev
code
Code
+### 🗺️ 4. Interactive Metro Network Map
+- High-resolution, interactive Delhi Metro network map with full zoom & pan controls.
+- Filter stations by specific lines (Red, Yellow, Blue, Violet, Pink, Magenta, Green, Grey, Airport Express).
-3. Build for production:
code
Bash
npm run build
code
Code
+### 📱 5. Progressive Web App (PWA) & Offline Access
+- Installable App: Works like a native mobile application on Android, iPhone, iPad, and Desktop.
+- 100% Offline Capability: Search routes, calculate fares, and view station details even without an internet connection.
+- Custom Brand Icon: Crisp vector app icon with custom app splash screens and maskable PWA badges.
-## Deployment
+---
-The application is pre-configured for deployment on Netlify with SPA redirects setup in netlify.toml and public/_redirects.
+## 🛠️ Tech Stack & Architecture
+
+| Layer | Tech / Tool |
+| :--- | :--- |
+| Frontend Framework | React 18 (TypeScript) |
+| Build Tool & Bundler | Vite 6 |
+| Styling & UI | Tailwind CSS, Lucide React Icons, Motion |
+| PWA & Offline Data | Service Worker, Web App Manifest, Local Cache Engine |
+| Backend / Cloud | Firebase Firestore (Optional Sync) |
+| Deployment Target | Netlify / Vercel / Cloud Run |
+
+---
+## 🚀 Quick Start (Local Development)
+
+### Prerequisites
+- Node.js (v18 or higher)
+- npm or yarn
+
+### Installation
+
+1. Clone the repository:
code
Bash
git clone https://github.com/YOUR_USERNAME/MetroX.git
cd MetroX
code
Code
+2. Install dependencies:
code
Bash
npm install
code
Code
+3. Start the development server:
code
Bash
npm run dev
code
Code
Open http://localhost:3000 in your browser.
+4. Build for production:
code
Bash
npm run build
code
Code
The compiled production output will be generated in the dist/ directory.
+---
+
+## 🌐 Deploying to Netlify
+
+This project is pre-configured for seamless deployment on Netlify:
+
+1. Connect your GitHub repository to Netlify.
+2. Netlify will automatically detect the settings from netlify.toml:
Build Command: npm run build
Publish Directory: dist
+3. Click Deploy Site!
+> Alternatively, run npm run build locally and drop the dist/ folder directly at app.netlify.com/drop.
+---
+## 📁 Project Structure
+
++MetroX/ +├── public/ # Static assets, icons, manifest & service worker +│ ├── favicon.svg # Vector SVG brand logo +│ ├── manifest.json # PWA configuration +│ └── _redirects # Netlify SPA redirect rules +├── scripts/ # PWA icon generation scripts +├── src/ +│ ├── components/ # UI components (Header, RouteFinder, Map, Timings, etc.) +│ ├── data/ # Delhi Metro stations, lines, and route matrix +│ ├── utils/ # Route graph algorithms & fare engine +│ ├── App.tsx # Main application layout +│ └── main.tsx # Application entry point +├── netlify.toml # Netlify build & rewrite configuration +└── package.json # Project dependencies and scripts +
+---
+## 📄 License
