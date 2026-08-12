# ⛅ Multi-Page Weather App

> A modern, responsive weather dashboard built using React.js, Vite, and OpenWeatherMap API. Features a dynamic "Midnight Aurora" theme system with dynamic animated weather backgrounds, unit toggles, and local storage persistence.

---

## 📋 Overview

A sleek weather application that provides real-time weather information for various cities. Built with modern glassmorphic UI design, client-side routing, and persistent user preferences.

---

## ✨ Features

- **Live Weather Updates** — Real-time metrics including temperature, weather condition, humidity, wind speed, and feels-like readings.
- **Dynamic Themes & Visuals** — Animated weather backgrounds (clear sky, clouds, rain, snow, mist) matching current condition data.
- **Dark & Light Mode** — Theme toggle with preference persistence saved via `localStorage`.
- **Unit Conversion** — Toggle between Celsius (°C) and Fahrenheit (°F).
- **Multi-City Support** — Quick city selection control with instant data fetching via Axios.
- **Multi-Page Routing** — Smooth client-side navigation between **Home**, **About**, and **Contact** pages using React Router DOM.
- **Fluid UI Animations** — Enhanced component entry and interactions using Framer Motion.
- **Responsive Design** — Fully optimized for mobile, tablet, and desktop views.

---

## 🛠️ Technologies Used

| Category | Technology |
| :--- | :--- |
| **Frontend Framework** | React.js + Vite |
| **Routing** | React Router DOM |
| **HTTP Client** | Axios |
| **Weather API** | OpenWeatherMap API |
| **Animations** | Framer Motion & CSS Keyframes |
| **Styling** | Modern CSS3 (Variables, Glassmorphism, Responsive Grid) |
| **State Persistence** | Web Storage API (`localStorage`) |

---

## 🌐 Weather API Integration

This application connects to the **OpenWeatherMap API** (`/weather` endpoint) to fetch live weather data points:

- 🌡️ **Temperature & Feels-Like**
- ☁️ **Weather Condition & Icons**
- 💧 **Humidity Percentage**
- 💨 **Wind Speed**

API Docs: [https://openweathermap.org/api](https://openweathermap.org/api)

---

## 🚀 Installation & Setup

### Prerequisites

Ensure you have the following installed on your system:

- [Node.js](https://nodejs.org/) (`v16.0` or higher)
- A package manager: [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)
- A free API key from [OpenWeatherMap](https://openweathermap.org/api)

---

### 📥 1. Clone the Repository

```bash
git clone [https://github.com/Hairy-Fish/Pragyan-Weather-App.git](https://github.com/Hairy-Fish/Pragyan-Weather-App.git)
cd Pragyan-Weather-App
```
📦 2. Install Dependencies

Install all project dependencies using your preferred package manager:

Using npm:
``` bash
npm install
```

Using yarn:
```bash
yarn install
```

Using pnpm:
```bash
pnpm install
```

💻 3. Running the Application
Development Mode

Run the local Vite development server with Hot Module Replacement (HMR):

Using npm:
```bash
npm run dev
```

👤 Author

Pragyan

    GitHub: @Hairy-Fish