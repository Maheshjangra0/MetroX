# 🚆 MetroX - Delhi Metro Route Planner & Navigation App

MetroX is a modern, high-performance, offline-first Progressive Web App (PWA) built for seamless navigation across the Delhi Metro network.

It helps users find the best metro route, calculate fares, locate the nearest station, explore the complete metro network, check train timings, and access station information even when offline.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react\&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript\&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss\&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite\&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Supported-5A0FC8?logo=pwa\&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

---

## ✨ Key Features

### 🧭 Smart Route Planner

Find the most efficient route between any two Delhi Metro stations.

* Shortest and fastest route calculation
* Supports routes across multiple metro lines
* Automatic interchange detection
* Clear line-switching instructions
* Estimated journey duration
* Total number of stations
* Detailed route breakdown

**Example:**

> Yellow Line → Rajiv Chowk → Blue Line → Destination

---

### 💰 Fare Calculator

Calculate metro fares quickly based on your journey.

* Standard token fare calculation
* Smart Card fare calculation
* Smart Card discount support
* Weekend and holiday fare handling
* Automatic fare calculation based on source and destination

---

### 📍 Live Nearest Station Detection

Use your device's GPS to find the nearest Delhi Metro station.

* Browser and mobile geolocation support
* Automatically detects the user's location
* Finds the closest metro station
* Displays approximate distance
* Helps users quickly navigate to the nearest station

> Location access is requested only when the user chooses to use the nearest-station feature.

---

### 🗺️ Interactive Metro Network Map

Explore the complete Delhi Metro network through an interactive map.

* Zoom and pan controls
* Station-level information
* Metro line filtering
* Multiple line support
* Easy-to-understand network visualization

Supported lines include:

* 🔴 Red Line
* 🟡 Yellow Line
* 🔵 Blue Line
* 🟢 Green Line
* 🟣 Violet Line
* 🩷 Pink Line
* 🟪 Magenta Line
* 🩶 Grey Line
* ✈️ Airport Express Line

---

### 🚉 Station Information

Get useful information about individual metro stations.

* Station name
* Metro line
* Interchange information
* Route connectivity
* Station-related details
* Nearby station information

---

### 🕐 First & Last Train Timings

Check operational timings for metro stations and terminal stations.

* First train timings
* Last train timings
* Terminal station information
* Line-wise timing information

---

### 📱 PWA & Offline Support

MetroX is designed as an installable Progressive Web App.

* Installable on Android
* Installable on iPhone and iPad
* Desktop PWA support
* Offline route planning
* Offline station data
* Offline fare calculation
* Service worker caching
* Custom app icons
* Splash screen support
* Maskable PWA icon support

Once the required data is cached, important MetroX features can continue working without an active internet connection.

---

## 🛠️ Tech Stack & Architecture

| Layer         | Technology                        |
| :------------ | :-------------------------------- |
| Frontend      | React 18                          |
| Language      | TypeScript                        |
| Build Tool    | Vite 6                            |
| Styling       | Tailwind CSS                      |
| Icons         | Lucide React                      |
| Animations    | Framer Motion                     |
| PWA           | Service Worker + Web App Manifest |
| Local Storage | Client-side Storage / Cache       |
| Backend       | Firebase Firestore                |
| Deployment    | Netlify / Vercel / Cloud Run      |

### Architecture Overview

```text
                    ┌─────────────────────┐
                    │       MetroX        │
                    │     React App       │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
       Route Engine       Fare Engine      Station Data
              │                │                │
              └────────────────┼────────────────┘
                               │
              ┌────────────────┴────────────────┐
              │                                 │
              ▼                                 ▼
       Local Cache / PWA                Firebase Firestore
              │
              ▼
        Offline Support
```

---

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:

* Node.js v18 or higher
* npm or yarn
* Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/MetroX.git
cd MetroX
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

> The exact port may vary depending on your Vite configuration.

### 4. Build for Production

```bash
npm run build
```

The optimized production build will be generated inside:

```text
dist/
```

### 5. Preview the Production Build

```bash
npm run preview
```

---

## 🌐 Deployment

MetroX can be deployed to platforms such as:

* Netlify
* Vercel
* Cloud Run
* Any static hosting provider supporting SPA applications

### Deploying to Netlify

The project can be configured with `netlify.toml` for automatic deployment.

Recommended settings:

```text
Build Command: npm run build
Publish Directory: dist
```

If SPA routing is used, make sure all application routes redirect to `index.html`.

Example `_redirects` file:

```text
/*    /index.html   200
```

---

## 📁 Project Structure

```text
MetroX/
│
├── public/
│   ├── favicon.svg
│   ├── manifest.json
│   ├── icons/
│   └── _redirects
│
├── scripts/
│   └── generate-icons.*
│
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── RouteFinder/
│   │   ├── MetroMap/
│   │   ├── FareCalculator/
│   │   ├── StationDetails/
│   │   └── TrainTimings/
│   │
│   ├── data/
│   │   ├── stations/
│   │   ├── lines/
│   │   └── routes/
│   │
│   ├── utils/
│   │   ├── routeEngine.*
│   │   ├── fareCalculator.*
│   │   └── distanceCalculator.*
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── netlify.toml
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🧠 Route Calculation

MetroX uses a graph-based route calculation system to determine efficient metro routes.

Each station is represented as a node, while connections between stations are represented as edges.

The route engine considers:

* Station connectivity
* Metro line changes
* Interchange stations
* Number of stops
* Estimated travel time
* Route efficiency

This allows MetroX to provide clear and practical navigation instructions instead of simply displaying a list of connected stations.

---

## 💾 Offline-First Architecture

MetroX stores essential metro information locally so that users can continue using important features without an active internet connection.

Cached information can include:

* Station data
* Metro lines
* Station connections
* Fare information
* Route data
* Application assets

The service worker handles caching and serves previously stored resources when the network is unavailable.

---

## 🔥 Firebase Integration

Firebase Firestore can be used for optional cloud-based synchronization and data management.

Potential uses include:

* Metro data updates
* Configuration management
* Remote station information
* Fare updates
* Application analytics
* Future user preferences

Core route planning and fare calculation are designed to work independently from the cloud wherever possible.

---

## 🔐 Privacy & Permissions

MetroX follows a privacy-focused approach.

* Location is accessed only when required for nearest-station detection.
* No location access is required for basic route planning.
* Offline features work without continuously sending location data to a server.
* Firebase integration is optional depending on deployment configuration.

---

## 📈 Future Improvements

Planned improvements may include:

* 🚦 Live metro status
* 🚆 Real-time train information
* ⏱️ Live arrival estimates
* 📍 Walking navigation to station entrances
* ♿ Accessibility information
* 🚪 Gate and exit recommendations
* 🔔 Service disruption alerts
* ⭐ Favorite stations and routes
* 🕘 Recent journeys
* 🌙 Dark mode
* 🌐 Multi-language support
* 📊 Journey history and statistics

---

## 🤝 Contributing

Contributions are welcome.

### Contribution Workflow

```bash
# Fork the repository

# Clone your fork
git clone https://github.com/YOUR_USERNAME/MetroX.git

# Create a feature branch
git checkout -b feature/your-feature

# Install dependencies
npm install

# Start development
npm run dev

# Make your changes

# Commit your changes
git add .
git commit -m "Add your feature"

# Push your branch
git push origin feature/your-feature
```

Then open a Pull Request on GitHub.

---

## 📄 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

## 🚆 MetroX

**Plan your route. Find your station. Ride smarter.**

Built with ❤️ for Delhi Metro commuters.
