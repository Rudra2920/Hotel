# Hotel Explorer - Copilot Instructions

## Project Overview

Hotel Explorer is a modern, responsive hotel discovery web application built with **React.js** that integrates with a public hotel REST API at `https://demohotelsapi.pythonanywhere.com/hotels/`. All hotel data is fetched dynamically from the backend API, ensuring real-time updates.

## Key Features

- Browse all available hotels from the public API
- **Filter hotels by city**: Select a specific city or view all hotels
- Search and filter hotels by destination, price range, and ratings
- View detailed hotel information
- Save favorite hotels to local storage
- Responsive design inspired by Airbnb and Booking.com
- Dynamic data loading from backend API
- Fast loading with optimized API calls

## Technology Stack

- **Frontend Framework**: React.js with Hooks
- **Routing**: React Router v6
- **State Management**: Context API
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page components (Home, Details, etc.)
├── context/          # Context API for state management
├── hooks/            # Custom React hooks
├── services/         # API service layer
├── styles/           # Global styles
├── utils/            # Utility functions
└── App.jsx           # Main app component
```

## Development Guidelines

- Use functional components with hooks
- Create reusable components for hotel cards, filters, and search
- Implement Context API for managing hotels and favorites
- Use Axios for API calls with proper error handling
- Follow responsive design patterns with Tailwind CSS
- Add loading states and error boundaries
- Optimize API calls to prevent excessive requests

## API Reference

- Base URL: `https://demohotelsapi.pythonanywhere.com/hotels/`
- Returns: Array of hotel objects with name, location, price, rating, etc.

## Common Tasks

- Add new feature: Create component in `src/components/`
- Add API call: Add method in `src/services/hotelService.js`
- Add page: Create file in `src/pages/` and add route in `App.jsx`
- Modify styles: Update Tailwind classes or add to `src/styles/`
