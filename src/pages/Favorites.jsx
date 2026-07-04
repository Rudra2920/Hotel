import React from "react";
import { useNavigate } from "react-router-dom";
import { useHotels } from "../hooks/useHotels";
import HotelCard from "../components/HotelCard";

const Favorites = () => {
  const navigate = useNavigate();
  const { favorites } = useHotels();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-12 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">My Favorite Hotels</h1>
          <p className="text-lg opacity-90">Hotels you've saved for later</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {favorites.length > 0 ? (
          <div>
            <div className="mb-6">
              <p className="text-gray-600">
                You have{" "}
                <span className="font-bold text-primary">
                  {favorites.length}
                </span>{" "}
                favorite hotel{favorites.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-5xl mb-4">❤️</p>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No Favorites Yet
            </h2>
            <p className="text-gray-600 mb-6">
              Start adding hotels to your favorites to save them for later
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
            >
              Browse Hotels
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
