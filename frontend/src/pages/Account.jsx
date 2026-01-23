import { Link, useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white shadow rounded p-6 text-center">
          <p className="font-semibold">You are not logged in</p>
          <Link
            to="/login"
            className="inline-block mt-4 bg-yellow-400 px-4 py-2 rounded font-semibold"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold">Your Account</h2>
        <p className="text-gray-600">
          Manage your profile and bookings just like Amazon
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white shadow rounded-lg p-6 mb-8 flex justify-between items-center flex-wrap gap-4">
        <div>
          <p className="text-sm text-gray-500">Hello</p>
          <h3 className="text-xl font-bold">{user.name}</h3>
          <p className="text-gray-700">{user.email}</p>
          <p className="mt-2">
            <span className="text-sm text-gray-500">Role: </span>
            <span className="font-semibold px-2 py-1 rounded bg-gray-100">
              {user.role === "ADMIN" ? "Car Owner" : "Customer"}
            </span>
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded font-semibold"
        >
          Logout
        </button>
      </div>

      {/* Amazon-like Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* My Bookings */}
        <Link
          to="/bookings"
          className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 border"
        >
          <h4 className="font-bold text-lg mb-1">My Bookings</h4>
          <p className="text-gray-600 text-sm">
            Track your rentals and download invoices.
          </p>
        </Link>

        {/* Cars */}
        <Link
          to="/cars"
          className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 border"
        >
          <h4 className="font-bold text-lg mb-1">Browse Cars</h4>
          <p className="text-gray-600 text-sm">
            Explore cars and book instantly.
          </p>
        </Link>

        {/* Owner tiles */}
        {user.role === "ADMIN" && (
          <>
            <Link
              to="/owner"
              className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 border"
            >
              <h4 className="font-bold text-lg mb-1">Owner Dashboard</h4>
              <p className="text-gray-600 text-sm">
                Access all owner tools in one place.
              </p>
            </Link>

            <Link
              to="/owner/manage-cars"
              className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 border"
            >
              <h4 className="font-bold text-lg mb-1">Manage Cars</h4>
              <p className="text-gray-600 text-sm">
                Edit / Delete cars listed in your fleet.
              </p>
            </Link>

            <Link
              to="/owner/bookings"
              className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 border"
            >
              <h4 className="font-bold text-lg mb-1">Owner Bookings</h4>
              <p className="text-gray-600 text-sm">
                See who booked your cars and earnings.
              </p>
            </Link>

            <Link
              to="/owner/add-car"
              className="bg-white shadow hover:shadow-lg transition rounded-lg p-6 border"
            >
              <h4 className="font-bold text-lg mb-1">Add New Car</h4>
              <p className="text-gray-600 text-sm">
                Add a new car to list for customers.
              </p>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
