import { Link } from "react-router-dom";

export default function OwnerDashboard() {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Owner Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          to="/owner/add-car"
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h3 className="text-xl font-bold mb-2">Add New Car</h3>
          <p>Add a new car to your rental listing.</p>
        </Link>

        <Link
          to="/owner/manage-cars"
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h3 className="text-xl font-bold mb-2">Manage My Cars</h3>
          <p>Edit or remove your existing cars.</p>
        </Link>

        <Link
            to="/owner/bookings"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
            <h3 className="text-xl font-bold mb-2">Booking History</h3>
            <p>View who booked your cars.</p>
        </Link>

      </div>
    </div>
  );
}
