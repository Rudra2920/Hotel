import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HotelProvider } from "./context/HotelContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import HotelDetail from "./pages/HotelDetail";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <HotelProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/hotel/:id" element={<HotelDetail />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route
                  path="*"
                  element={
                    <div className="min-h-screen flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                          404
                        </h1>
                        <p className="text-gray-600 mb-6">Page not found</p>
                        <a
                          href="/"
                          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Back to Home
                        </a>
                      </div>
                    </div>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </HotelProvider>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
