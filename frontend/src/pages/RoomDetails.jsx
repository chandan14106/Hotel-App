import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [room, setRoom] = useState(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/rooms/${id}`);
        setRoom(res.data);
      } catch (err) {
        setError("Room not found");
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const nights = Math.ceil(
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
    );
    return nights > 0 ? nights : 0;
  };

  const nights = calculateNights();
  const totalPrice = nights * (room?.price || 0);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      navigate("/login");
      return;
    }

    if (nights <= 0) {
      setError("Please select valid check-in and check-out dates");
      return;
    }

    setBooking(true);
    try {
      await api.post("/bookings", {
        room: id,
        checkIn,
        checkOut,
      });
      setSuccess("Booking confirmed!");
      setTimeout(() => navigate("/my-bookings"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading room...</p>;
  if (error && !room)
    return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Room Image + Info */}
        <div>
          <img
            src={
              room.image ||
              "https://via.placeholder.com/500x350?text=Room+Image"
            }
            alt={room.type}
            className="w-full h-72 object-cover rounded-lg shadow"
          />
          <h2 className="text-2xl font-bold mt-4">{room.type} Room</h2>
          <p className="text-gray-500 mb-2">Room No: {room.roomNumber}</p>
          <p className="text-gray-700 mb-4">{room.description}</p>
          <p className="text-blue-600 font-bold text-xl">
            ₹{room.price} / night
          </p>
          <span
            className={`inline-block mt-2 text-xs px-2 py-1 rounded ${
              room.isBooked
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {room.isBooked ? "Currently Booked" : "Available"}
          </span>
        </div>

        {/* Booking Form */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h3 className="text-xl font-semibold mb-4">Book This Room</h3>

          {error && (
            <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
          )}
          {success && (
            <p className="text-green-600 text-sm mb-3 text-center">
              {success}
            </p>
          )}

          <form onSubmit={handleBooking}>
            <label className="block text-sm text-gray-600 mb-1">
              Check-in
            </label>
            <input
              type="date"
              value={checkIn}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <label className="block text-sm text-gray-600 mb-1">
              Check-out
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn || new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {nights > 0 && (
              <div className="bg-gray-50 rounded p-3 mb-4 text-sm">
                <div className="flex justify-between">
                  <span>{nights} night(s) × ₹{room.price}</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between font-bold mt-1 border-t pt-1">
                  <span>Total</span>
                  <span>₹{totalPrice}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={room.isBooked || booking}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
            >
              {room.isBooked
                ? "Not Available"
                : booking
                ? "Booking..."
                : user
                ? "Confirm Booking"
                : "Login to Book"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;