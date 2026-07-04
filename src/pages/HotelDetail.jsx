import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import hotelService from "../services/hotelService";
import Loading from "../components/Loading";
import Error from "../components/Error";

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setLoading(true);

        const data = await hotelService.getHotelById(id);

        // Handles both {data:{...}} and direct object
        setHotel(data.data || data);
      } catch (err) {
        console.error(err);
        setError("Unable to load hotel details.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [id]);

  if (loading) return <Loading message="Loading Hotel..." />;

  if (error)
    return (
      <Error
        message={error}
        onRetry={() => window.location.reload()}
      />
    );

  if (!hotel)
    return (
      <div className="text-center py-20">
        Hotel not found.
      </div>
    );

  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="max-w-7xl mx-auto px-4 py-8">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          ← Back
        </button>

        {/* Main Image */}
        <img
          src={
            hotel.thumbnail ||
            hotel.photos?.[0] ||
            "https://via.placeholder.com/900x500"
          }
          alt={hotel.name}
          className="w-full h-[500px] object-cover rounded-xl shadow"
        />

        {/* Basic Info */}
        <div className="bg-white rounded-xl shadow mt-8 p-8">

          <div className="flex justify-between items-center">

            <div>
              <h1 className="text-4xl font-bold">
                {hotel.name}
              </h1>

              <p className="text-xl text-gray-500 mt-2">
                📍 {hotel.location}
              </p>
            </div>

            <div className="text-right">

              <h2 className="text-3xl font-bold text-blue-600">
                ₹{hotel.price}
              </h2>

              <p className="text-yellow-500 text-xl mt-2">
                ⭐ {hotel.rating}
              </p>

            </div>

          </div>

          {/* Description */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-3">
              Description
            </h2>

            <p className="text-gray-700 leading-8">
              {hotel.description}
            </p>

          </div>

          {/* Photo Gallery */}

          {hotel.photos && hotel.photos.length > 0 && (

            <div className="mt-10">

              <h2 className="text-2xl font-bold mb-5">
                Hotel Gallery
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                {hotel.photos.map((photo, index) => (

                  <img
                    key={index}
                    src={photo}
                    alt={`Hotel ${index + 1}`}
                    className="h-44 w-full object-cover rounded-lg hover:scale-105 transition"
                  />

                ))}

              </div>

            </div>

          )}

          {/* Book Button */}

          <button className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg text-lg font-semibold">
            Book Now
          </button>

        </div>

      </div>

    </div>
  );
};

export default HotelDetail;