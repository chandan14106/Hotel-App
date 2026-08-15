import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">
        Hotel App
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/rooms" className="hover:underline">
          Rooms
        </Link>

        {user ? (
          <>
            <Link to="/my-bookings" className="hover:underline">
              My Bookings
            </Link>
            {user.role === "admin" && (
              <Link to="/admin" className="hover:underline">
                Admin
              </Link>
            )}
            <span className="text-sm">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">
              Login
            </Link>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;