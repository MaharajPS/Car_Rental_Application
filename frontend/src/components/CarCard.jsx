import { useNavigate } from "react-router-dom";

export default function CarCard({ car }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition">
      <img
        src={car.imageUrl}
        alt={car.brand}
        className="h-56 sm:h-44 w-full object-cover rounded-t-lg"
      />

      <div className="p-4">
        <h3 className="font-bold text-lg">
          {car.brand} {car.model}
        </h3>

        <p className="text-sm text-gray-600">Owner: {car.ownerName}</p>

        <p className="text-xl font-semibold text-green-700 mb-3">
          ₹{car.pricePerDay} / day
        </p>

        {car.availableFrom && (
          <p className="text-sm text-red-600">
            Available from: {car.availableFrom}
          </p>
        )}

        <button
          onClick={() => navigate(`/car/${car.id}`)}
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-lg font-semibold"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
