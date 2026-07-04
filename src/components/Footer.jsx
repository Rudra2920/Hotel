import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <img
                src="https://www.reshot.com/preview-assets/icons/RE94SX2WQV/hotel-RE94SX2WQV.svg"
                alt="Hotel Logo"
                className="w-6 h-6"
              />
              <span>Hotel Explorer</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Discover your perfect hotel stay with ease using our API-powered
              hotel discovery platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Browse Hotels
                </a>
              </li>
              <li>
                <a
                  href="/favorites"
                  className="hover:text-white transition-colors"
                >
                  My Favorites
                </a>
              </li>
              <li>
                <a
                  href="https://demohotelsapi.pythonanywhere.com/hotels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  API Docs
                </a>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  City Filtering
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Advanced Search
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Save Favorites
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Hotel Explorer. Built with React.js and powered by the
              Hotel Search API.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://demohotelsapi.pythonanywhere.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                API Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
