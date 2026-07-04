import axios from "axios";

const API_BASE_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";

const hotelService = {
  // Get all hotels
  getAllHotels: async () => {
    try {
      const response = await axios.get(API_BASE_URL);

      return response.data.data || [];
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  // Get hotel by ID
  getHotelById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}${id}/`);

      // IMPORTANT
      return response.data.data || response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  },

  // Search
  searchHotels: async (query) => {
    try {
      const response = await axios.get(API_BASE_URL);

      const hotels = response.data.data || [];

      return hotels.filter(
        (hotel) =>
          hotel.name.toLowerCase().includes(query.toLowerCase()) ||
          hotel.location.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
};

export default hotelService;