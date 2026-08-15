import { Link } from "react-router-dom";

function RoomCard({ room }) {
  return (
    <Link
      to={`/rooms/${room._id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition block"
    >
      <img
        src={room.image || "https://via.placeholder.com/400x250?text=Room+Image"}
        alt={room.type}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{room.type} Room</h3>
        <p className="text-sm text-gray-500 mb-2">Room No: {room.roomNumber}</p>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{room.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-blue-600 font-bold">₹{room.price}/night</span>
          <span
            className={`text-xs px-2 py-1 rounded ${
              room.isBooked
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {room.isBooked ? "Booked" : "Available"}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default RoomCard;