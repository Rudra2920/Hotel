import React, { useEffect } from "react";
import { useHotels } from "../hooks/useHotels";
import hotelService from "../services/hotelService";
import HotelCard from "../components/HotelCard";
import CityFilter from "../components/CityFilter";
import Loading from "../components/Loading";
import Error from "../components/Error";

const Home = () => {
  const {
    filteredHotels,
    loading,
    error,
    setLoading,
    setError,
    setHotels,
    hotels,
  } = useHotels();

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await hotelService.getAllHotels();
        // Ensure each hotel has a unique ID
        const hotelsWithIds = (Array.isArray(data) ? data : []).map(
          (hotel, index) => ({
            ...hotel,
            id: hotel.id || index,
          }),
        );
        setHotels(hotelsWithIds);
      } catch (err) {
        setError(
          err.message || "Failed to load hotels. Please try again later.",
        );
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [setLoading, setError, setHotels]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    // Retry fetching hotels
    const fetchHotels = async () => {
      try {
        const data = await hotelService.getAllHotels();
        const hotelsWithIds = (Array.isArray(data) ? data : []).map(
          (hotel, index) => ({
            ...hotel,
            id: hotel.id || index,
          }),
        );
        setHotels(hotelsWithIds);
      } catch (err) {
        setError(
          err.message || "Failed to load hotels. Please try again later.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Image */}
      <section className="relative h-96 md:h-[500px] bg-gradient-to-r from-primary via-secondary to-primary overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1605651531144-51381895e23d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3OTc3NzV8MHwxfHNlYXJjaHwxODZ8fGhvdGVsfGVufDB8fHx8MTc1NjM5MzU4MHww&ixlib=rb-4.1.0&q=80&w=1080")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Hotel Search API Playground
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8">
            Click a city to see a mock API response
          </p>
          <a
            href="https://demohotelsapi.pythonanywhere.com/hotels/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-primary font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
          >
            Go to API
          </a>
        </div>
      </section>

      {/* City Filter Section */}
      {!loading && <CityFilter />}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12" id="hotel-results">
        {/* Error State */}
        {error && <Error message={error} onRetry={handleRetry} />}

        {/* Loading State */}
        {loading && <Loading message="Fetching hotels..." />}

        {/* Results */}
        {!loading && !error && filteredHotels.length > 0 && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading &&
          !error &&
          filteredHotels.length === 0 &&
          hotels.length > 0 && (
            <div className="text-center py-16">
              <p className="text-4xl mb-4">😕</p>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                No hotels found in this city
              </h3>
              <p className="text-gray-600 mb-6">
                Try selecting a different city
              </p>
            </div>
          )}
      </div>

      {/* API Feature Examples Section */}
      {!loading && !error && hotels.length > 0 && (
        <section className="bg-white py-16 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
              🔍 API Feature Examples
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Get All Hotels
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Get All Hotels
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Get Hotel by ID
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Get Hotel by ID
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Filter by Name or Location
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Filter by Name or Location
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Filter by Price
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Filter by Price
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Filter by Price Range
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Filter by Price Range
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Filter by Rating
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Filter by Rating
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Filter by Rating Range
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Filter by Rating Range
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Search (Name / Location)
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Search Hotels
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Limit / Skip Pagination
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Limit / Skip Pagination
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Sorting
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Sorting
                </button>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Create / Update / Delete
                </h3>
                <button className="w-full bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  Create / Update / Delete
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
