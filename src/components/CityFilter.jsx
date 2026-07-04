import React, { useMemo } from "react";
import { useHotels } from "../hooks/useHotels";

const CityFilter = () => {
  const { hotels, selectedCity, setSelectedCity, getCities } = useHotels();

  const cities = useMemo(() => getCities(), [getCities]);

  const handleCityChange = (city) => {
    setSelectedCity(city);
    // Smooth scroll to hotel results
    setTimeout(() => {
      document
        .getElementById("hotel-results")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="bg-white py-12 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-gray-700 leading-relaxed">
          {/* All Hotels Link */}
          <span
            onClick={() => handleCityChange("All Hotels")}
            className={`cursor-pointer font-semibold mr-6 inline-block transition-colors ${
              selectedCity === "All Hotels"
                ? "text-primary underline"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            All Hotels
          </span>

          {/* City Links */}
          {cities.map((city, index) => (
            <span key={city}>
              <span
                onClick={() => handleCityChange(city)}
                className={`cursor-pointer font-semibold transition-colors ${
                  selectedCity === city
                    ? "text-primary underline"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {city}
              </span>
              {index < cities.length - 1 && (
                <span className="text-gray-400 mx-3">•</span>
              )}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

export default CityFilter;
