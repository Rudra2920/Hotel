# Hotel Explorer

A modern, responsive hotel discovery web application inspired by the Hotel Search API Playground. Built with **React.js**, this application integrates with a public hotel REST API and provides a professional, feature-rich interface for browsing and discovering hotels. All hotel data is fetched dynamically from the backend API, ensuring real-time updates across the application.

## 🌟 Features

- **Dynamic Hotel Listing**: Browse all available hotels fetched from the public API
- **City-Based Filtering**: Filter hotels by selecting a specific city with hotel counts or view all hotels
- **Advanced Search**: Search by destination, filter by price range and ratings
- **Hotel Details**: View complete hotel information including full description, amenities, and contact details
- **Favorites Management**: Save favorite hotels to local storage for quick access
- **Responsive Design**: Professional UI inspired by the Hotel Search API Playground
- **Real-Time Data**: All data is dynamically fetched from the backend API
- **Error Handling**: Comprehensive error handling with retry functionality
- **Loading States**: Visual feedback during data fetching with loading spinners
- **Beautiful UI**: Modern gradient design with smooth animations and professional styling
- **API Documentation**: Built-in API feature examples and direct links to API docs

## 🛠 Technology Stack

| Technology          | Purpose                        |
| ------------------- | ------------------------------ |
| **React.js 18**     | Frontend framework with Hooks  |
| **React Router v6** | Client-side routing            |
| **Context API**     | State management               |
| **Axios**           | HTTP client for API calls      |
| **Tailwind CSS**    | Utility-first CSS framework    |
| **Vite**            | Fast build tool and dev server |

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── HotelCard.jsx      # Hotel display card with city info
│   ├── Header.jsx         # Navigation header
│   ├── CityFilter.jsx     # City selection filter component
│   ├── SearchBar.jsx      # Search and advanced filter component
│   ├── Loading.jsx        # Loading spinner
│   ├── Error.jsx          # Error message display
│   ├── ErrorBoundary.jsx  # React error boundary
│   └── Footer.jsx         # Application footer
├── pages/            # Page components
│   ├── Home.jsx           # Main hotel listing page with city filter
│   ├── HotelDetail.jsx    # Individual hotel details page
│   └── Favorites.jsx      # Saved favorites page
├── context/          # Context API for state
│   └── HotelContext.jsx   # Hotel state management with city filtering
├── services/         # API service layer
│   └── hotelService.js    # Hotel API calls
├── hooks/            # Custom React hooks
│   └── useHotels.js       # Hook to access hotel context
├── utils/            # Utility functions
│   └── helpers.js         # Helper functions
├── styles/           # Global styles
│   └── index.css          # Global CSS with Tailwind
└── App.jsx           # Main app component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or extract the project**

   ```bash
   cd Hotel
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   The application will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized build will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📡 API Reference

The application fetches data from a public hotel API:

- **Base URL**: `https://demohotelsapi.pythonanywhere.com/hotels/`
- **Method**: GET
- **Response**: Array of hotel objects with properties:
  - `id`: Unique hotel identifier
  - `name`: Hotel name
  - `location`: Hotel location/city
  - `price`: Price per night (number)
  - `rating`: Hotel rating (0-5 stars)
  - `description`: Hotel description
  - `image`: Hotel image URL
  - `amenities`: List of amenities
  - `email`: Contact email
  - `phone`: Contact phone

## 🎯 Key Components

### CityFilter

Displays available cities from the API data and allows users to filter hotels by city.

```jsx
<CityFilter />
```

Features:

- Shows all cities extracted from hotel data
- "All Hotels" option to display all available hotels
- Dynamic city list updates based on fetched data
- Click to filter hotels by selected city

### HotelCard

Displays hotel information in a card format with city, location, rating, price, and description.

```jsx
<HotelCard hotel={hotelData} />
```

### SearchBar

Allows users to perform advanced filtering by destination, price, and rating.

```jsx
<SearchBar />
```

### HotelContext

Manages application state including hotels list, favorites, city selection, and filters.

```javascript
const {
  hotels,
  filteredHotels,
  favorites,
  selectedCity,
  getCities,
  toggleFavorite,
} = useHotels();
```

## 🔑 Key Features

### State Management

- Uses React Context API for global state
- Favorites persisted to browser localStorage
- Efficient filtering without re-fetching

### Error Handling

- Try-catch blocks for API calls
- User-friendly error messages
- Retry functionality
- React Error Boundary for component errors

### Performance Optimization

- Debounced search to reduce API calls
- Lazy loading considerations
- Optimized re-renders with useCallback

### Responsive Design

- Mobile-first approach
- Tailwind CSS grid system
- Hamburger menu for mobile navigation

## 📱 Pages

### Home (`/`)

- Displays all available hotels fetched from the API
- **City-based filtering**: Select a specific city to view only hotels in that city
- "All Hotels" option to reset city filter and view all hotels
- Advanced search and filter functionality (destination, price range, ratings)
- Dynamic city list extracted from hotel data
- Grid layout for hotel cards with detailed information
- Loading and error states with retry functionality

### Hotel Detail (`/hotel/:id`)

- Detailed view of a single hotel
- Full amenities list
- Contact information
- Book Now button (placeholder)
- Favorite toggle

### Favorites (`/favorites`)

- Displays saved favorite hotels
- Persisted using localStorage
- Quick access to previously selected hotels

## 🛡 Error Handling

The application includes comprehensive error handling:

1. **API Error Handling**: Catches and displays API errors with retry option
2. **Component Error Boundary**: Catches component rendering errors
3. **Validation**: Validates API responses and provides fallbacks

## 💾 Local Storage

The application uses browser localStorage to persist favorites:

- Key: `hotelFavorites`
- Format: JSON array of hotel objects
- Syncs on each update

## 🎨 Styling

The application uses Tailwind CSS with custom color scheme:

- **Primary Color**: #FF6B6B (Red)
- **Secondary Color**: #4ECDC4 (Teal)
- **Accent Color**: #FFE66D (Yellow)

## 📝 Development Guidelines

1. **Components**: Keep components small and reusable
2. **State**: Use Context API for global state
3. **API Calls**: Always handle loading and error states
4. **Styling**: Use Tailwind utility classes
5. **Performance**: Use useCallback and useMemo when needed

## 🐛 Troubleshooting

### Hotels not loading

- Check API endpoint accessibility
- Open browser DevTools to check network requests
- Verify internet connection

### Favorites not persisting

- Check if localStorage is enabled in browser
- Clear browser cache if issues persist

### Styling issues

- Ensure Tailwind CSS is properly configured
- Run `npm run build` to regenerate styles

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Future Enhancements

- [ ] User authentication and accounts
- [ ] Advanced search filters
- [ ] Hotel reviews and ratings system
- [ ] Booking functionality
- [ ] Payment integration
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark mode theme

## 📄 License

This project is open source and available for educational and commercial use.

## 👥 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📧 Support

For support or questions, please refer to the [copilot-instructions.md](.github/copilot-instructions.md) file for project-specific guidelines.

---

**Built with ❤️ using React.js and Tailwind CSS**
