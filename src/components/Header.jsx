import React from "react";
import { Link } from "react-router-dom";
import { useHotels } from "../hooks/useHotels";

const Header = () => {
  const { favorites } = useHotels();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"
          >
            <img
              src="https://www.reshot.com/preview-assets/icons/RE94SX2WQV/hotel-RE94SX2WQV.svg"
              alt="Hotel Logo"
              className="w-8 h-8"
            />
            <span>Hotel Explorer</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              Browse Hotels
            </Link>
            <a
              href="https://demohotelsapi.pythonanywhere.com/hotels/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-primary font-medium transition-colors"
            >
              API Docs
            </a>
            <Link
              to="/favorites"
              className="text-gray-700 hover:text-primary font-medium transition-colors flex items-center gap-2"
            >
              <span>❤️</span>
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="bg-primary text-white text-xs rounded-full px-2 py-0.5">
                  {favorites.length}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Link
            to="/favorites"
            className="md:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white hover:bg-red-700 transition-colors"
          >
            ❤️ {favorites.length > 0 && favorites.length}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
