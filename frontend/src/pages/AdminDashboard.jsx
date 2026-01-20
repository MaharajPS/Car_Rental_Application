import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-3 gap-6">
      <Link to="/admin/add-car" className="bg-white p-6 rounded shadow">
        <h3 className="font-bold">Add Car</h3>
      </Link>

      <Link to="/admin/manage-cars" className="bg-white p-6 rounded shadow">
        <h3 className="font-bold">Manage Cars</h3>
      </Link>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="font-bold">View Bookings</h3>
      </div>
    </div>
  );
}
