import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-3">
        <Link to="/cars" className="text-2xl font-bold text-yellow-400">
          CarRent
        </Link>

        <div className="flex gap-4 items-center flex-wrap">
          <Link to="/cars" className="hover:text-yellow-400">Cars</Link>
          <Link to="/account" className="hover:text-yellow-400">Account</Link>

          <Link to="/bookings" className="hover:text-yellow-400">My Bookings</Link>

          {user ? (
            <>
              <span className="bg-gray-800 px-3 py-1 rounded">
                Hi, {user.name}
              </span>

              {user.role === "ADMIN" && (
                <Link
                  to="/owner"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Owner Panel
                </Link>
              )}

              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="bg-yellow-400 text-black px-4 py-2 rounded">
                Sign In
              </Link>
              <Link to="/signup" className="bg-gray-700 text-white px-4 py-2 rounded">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
