# 🚚 LogiTrack - Logistics Tracking System MVP

A modern, interactive logistics tracking system built with React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🛒 Buyer Portal
- Place orders with item details, quantity, and delivery time window
- Track order status in real-time
- View all your orders and their current status
- Automatic truck assignment notification

### 🏭 Factory Dashboard
- View all incoming orders
- Manage order preparation workflow
- Filter orders by status (Pending, Preparing, Ready for Pickup)
- Real-time statistics dashboard
- Update order status through the preparation process

### 📍 Live Tracking
- Monitor active deliveries in real-time
- Interactive visual tracking display
- Detailed delivery information
- Driver and truck assignment details
- Route visualization with origin and destination markers

## 🚀 Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library

## 📦 Installation

```bash
npm install
```

## 🏃‍♂️ Running the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 🗂️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navigation.tsx   # Main navigation bar
│   └── OrderCard.tsx    # Order display card
├── pages/              # Main page components
│   ├── BuyerPage.tsx   # Buyer order placement interface
│   ├── FactoryPage.tsx # Factory management dashboard
│   └── TrackingPage.tsx # Live tracking interface
├── services/           # Business logic and data
│   └── api.ts          # Mock API and data services
├── types/              # TypeScript type definitions
│   └── index.ts        # Core data types
├── App.tsx             # Main app component with routing
└── main.tsx            # Application entry point
```

## 🔄 Workflow

1. **Buyer** places an order via the Buyer Portal
2. **System** automatically assigns the best available truck (based on location and capacity)
3. **Factory** receives the order and updates status through preparation stages
4. **Driver** is notified and begins transit
5. **Live tracking** shows real-time GPS location
6. **Delivery** is marked complete by the driver

## 🎨 UI/UX Features

- Clean, modern interface
- Responsive design for all screen sizes
- Real-time updates (auto-refresh every 3 seconds)
- Interactive status updates
- Color-coded order statuses
- Smooth transitions and animations
- Intuitive navigation

## 📝 Order Status Flow

```
Pending → Preparing → Ready for Pickup → In Transit → Delivered
```

## 🔧 Development Notes

This is an MVP with mock data stored in memory. In a production environment, you would:

- Replace mock API with real backend endpoints
- Implement actual GPS tracking
- Add authentication and authorization
- Use a real mapping service (Google Maps, Mapbox, etc.)
- Add WebSocket connections for real-time updates
- Implement database persistence

---

**Note:** This is an MVP using mock data for demonstration purposes. All truck locations and tracking data are simulated.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
