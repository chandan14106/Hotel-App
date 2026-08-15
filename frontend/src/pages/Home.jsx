import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import RoomCard from "../components/RoomCard";

function Home() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get("/rooms");
        setRooms(res.data.slice(0, 3)); // sirf 3 featured rooms
      } catch (err) {
        console.log("Failed to load featured rooms");
      }
    };
    fetchRooms();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div
        className="relative h-[70vh] flex items-center justify-center text-center text-white bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600')",
        }}
      >
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Welcome to Hotel App
          </h1>
          <p className="text-lg mb-6 max-w-xl mx-auto px-4">
            Comfortable stays, best prices, and a seamless booking experience.
          </p>
          <Link
            to="/rooms"
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded font-semibold"
          >
            Browse Rooms
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 px-6 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        <div>
          <h3 className="text-xl font-semibold mb-2">🏨 Comfortable Rooms</h3>
          <p className="text-gray-600 text-sm">
            Clean, cozy, and well-equipped rooms for every budget.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">💳 Easy Booking</h3>
          <p className="text-gray-600 text-sm">
            Book your stay in just a few clicks, anytime.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">⭐ Best Prices</h3>
          <p className="text-gray-600 text-sm">
            Transparent pricing with no hidden charges.
          </p>
        </div>
      </div>

      {/* Featured Rooms */}
      {rooms.length > 0 && (
        <div className="py-12 px-6 bg-gray-50">
          <h2 className="text-2xl font-bold text-center mb-8">
            Featured Rooms
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/rooms"
              className="text-blue-600 font-semibold hover:underline"
            >
              View All Rooms →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;