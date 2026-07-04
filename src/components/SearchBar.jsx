import React, { useState } from "react";
import { useHotels } from "../hooks/useHotels";
import { debounce } from "../utils/helpers";

const SearchBar = () => {
  const { searchFilters, updateSearchFilters, clearFilters } = useHotels();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleDestinationChange = debounce((value) => {
    updateSearchFilters({ destination: value });
  }, 300);

  const handlePriceChange = debounce((field, value) => {
    updateSearchFilters({ [field]: value ? parseFloat(value) : 0 });
  }, 300);

  const handleRatingChange = debounce((value) => {
    updateSearchFilters({ minRating: value ? parseFloat(value) : 0 });
  }, 300);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        🔎 Search Hotels
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        {/* Destination Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Destination
          </label>
          <input
            type="text"
            placeholder="Enter hotel name or city..."
            defaultValue={searchFilters.destination}
            onChange={(e) => handleDestinationChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Min Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Price
          </label>
          <input
            type="number"
            placeholder="$0"
            min="0"
            defaultValue={
              searchFilters.minPrice === 0 ? "" : searchFilters.minPrice
            }
            onChange={(e) => handlePriceChange("minPrice", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Max Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Price
          </label>
          <input
            type="number"
            placeholder="$5000"
            min="0"
            defaultValue={
              searchFilters.maxPrice === Infinity ? "" : searchFilters.maxPrice
            }
            onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Min Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Rating
          </label>
          <select
            defaultValue={
              searchFilters.minRating === 0 ? "" : searchFilters.minRating
            }
            onChange={(e) => handleRatingChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Any</option>
            <option value="3">3+ Stars</option>
            <option value="4">4+ Stars</option>
            <option value="5">5 Stars</option>
          </select>
        </div>
      </div>

      {/* Clear Filters Button */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={clearFilters}
          className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
