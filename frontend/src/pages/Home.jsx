import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Rent Your Dream Car Easily 🚗
            </h1>
            <p className="text-gray-600 mb-6">
              Affordable. Reliable. Instant Booking.
            </p>
            <Link to="/cars" className="bg-blue-600 text-white px-6 py-3 rounded">
              Browse Cars
            </Link>
          </div>
          <img src="https://images.unsplash.com/photo-1549924231-f129b911e442"
               className="rounded shadow"/>
        </div>
      </div>
    </div>
  );
}
