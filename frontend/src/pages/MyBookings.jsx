import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings/mybookings");
      setBookings(res.data);
    } catch (err) {
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId);
    try {
      await api.put(`/bookings/cancel/${bookingId}`);
      fetchBookings(); // refresh list
    } catch (err) {
      alert("Failed to cancel booking");
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const statusColor = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  if (loading) return <p className="text-center mt-10">Loading your bookings...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">My Bookings</h2>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500">
          You haven't booked any rooms yet.
        </p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-4"
            >
              <img
                src={
                  b.room?.image ||
                  "https://via.placeholder.com/150x100?text=Room"
                }
                alt={b.room?.type}
                className="w-full sm:w-36 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-lg">
                    {b.room?.type} Room (No: {b.room?.roomNumber})
                  </h3>
                  <span
                    className={`text-xs px-2 py-1 rounded ${statusColor[b.status]}`}
                  >
                    {b.status}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {formatDate(b.checkIn)} → {formatDate(b.checkOut)}
                </p>
                <p className="text-blue-600 font-bold mt-1">
                  ₹{b.totalPrice}
                </p>

                {b.status !== "cancelled" && (
                  <button
                    onClick={() => handleCancel(b._id)}
                    disabled={cancellingId === b._id}
                    className="mt-2 text-sm text-red-600 hover:underline disabled:text-gray-400"
                  >
                    {cancellingId === b._id ? "Cancelling..." : "Cancel Booking"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;