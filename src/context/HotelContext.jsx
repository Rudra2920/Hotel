import React, { createContext, useState, useCallback, useEffect } from "react";

export const HotelContext = createContext();

export const HotelProvider = ({ children }) => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState("All Hotels");
  const [searchFilters, setSearchFilters] = useState({
    destination: "",
    minPrice: 0,
    maxPrice: Infinity,
    minRating: 0,
  });

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("hotelFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("hotelFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Get unique cities from hotels
  const getCities = useCallback(() => {
    const cities = [
      ...new Set(
        hotels.map((hotel) => hotel.city || hotel.location).filter(Boolean),
      ),
    ];
    return cities.sort();
  }, [hotels]);

  // Apply filters to hotels
  const applyFilters = useCallback(() => {
    let filtered = hotels;

    // Filter by city only
    if (selectedCity !== "All Hotels") {
      filtered = filtered.filter(
        (hotel) => (hotel.city || hotel.location) === selectedCity,
      );
    }

    setFilteredHotels(filtered);
  }, [hotels, selectedCity]);

  // Apply filters when hotels or search filters change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const updateSearchFilters = (newFilters) => {
    setSearchFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const toggleFavorite = (hotelId) => {
    setFavorites((prev) => {
      const isFavorited = prev.some((fav) => fav.id === hotelId);
      if (isFavorited) {
        return prev.filter((fav) => fav.id !== hotelId);
      } else {
        const hotel = hotels.find((h) => h.id === hotelId);
        return hotel ? [...prev, hotel] : prev;
      }
    });
  };

  const isFavorited = (hotelId) => {
    return favorites.some((fav) => fav.id === hotelId);
  };

  const clearFilters = () => {
    setSearchFilters({
      destination: "",
      minPrice: 0,
      maxPrice: Infinity,
      minRating: 0,
    });
    setSelectedCity("All Hotels");
  };

  return (
    <HotelContext.Provider
      value={{
        hotels,
        setHotels,
        filteredHotels,
        favorites,
        loading,
        setLoading,
        error,
        setError,
        searchFilters,
        updateSearchFilters,
        toggleFavorite,
        isFavorited,
        clearFilters,
        selectedCity,
        setSelectedCity,
        getCities,
      }}
    >
      {children}
    </HotelContext.Provider>
  );
};
