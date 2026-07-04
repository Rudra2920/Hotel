import React from "react";
import { Link } from "react-router-dom";
import { useHotels } from "../hooks/useHotels";
import { formatPrice, formatRating } from "../utils/helpers";

const HotelCard = ({ hotel }) => {
  const { toggleFavorite, isFavorited } = useHotels();

  const isFav = isFavorited(hotel.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(hotel.id);
  };

  return (
    <Link to={`/hotel/${hotel.id}`} className="block">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">

        {/* Hotel Image */}
        <div className="relative h-56 overflow-hidden group">
          <img
            src={
              hotel.thumbnail ||
              hotel.photos?.[0] ||
              "https://via.placeholder.com/600x400?text=No+Image"
            }
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/600x400?text=No+Image";
            }}
          />

          {/* Favourite Button */}
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:scale-110 transition"
          >
            {isFav ? "❤️" : "🤍"}
          </button>

          {/* Rating */}
          <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full shadow">
            ⭐ {formatRating(hotel.rating)}
          </div>
        </div>

        {/* Details */}
        <div className="p-4">

          <h2 className="text-xl font-semibold text-gray-800">
            {hotel.name}
          </h2>

          <p className="text-gray-500 mt-1">
            📍 {hotel.location}
          </p>

          <p className="text-gray-600 mt-3 line-clamp-2">
            {hotel.description}
          </p>

          <div className="mt-4 flex justify-between items-center">

            <span className="text-2xl font-bold text-blue-600">
              {formatPrice(hotel.price)}
            </span>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              View Details
            </button>

          </div>

        </div>

      </div>
    </Link>
  );
};

export default HotelCard;