import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [days, setDays] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    axios
      .get(`http://localhost:8080/cars/${id}`)
      .then(res => {
        setCar(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching car:", err);
        setLoading(false);
      });
  }, [id]);

  const handleBookNow = () => {
    navigate(`/checkout/${car.id}?days=${days}`);
  };

  if (loading) return <p className="text-center mt-10">Loading car details...</p>;
  if (!car) return <p className="text-center mt-10 text-red-600">Car not found</p>;

  const isUnavailable =
    car.availableFrom &&
    new Date(car.availableFrom) > new Date();

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow rounded mt-6">
      <img
        src={car.imageUrl}
        alt={`${car.brand} ${car.model}`}
        className="w-full h-72 object-cover rounded"
      />

      <h2 className="text-2xl font-bold mt-4">
        {car.brand} {car.model}
      </h2>

      <p className="text-gray-600">Year: {car.year}</p>
      <p className="text-gray-600">Owner: {car.ownerName}</p>

      <p className="text-lg font-semibold text-green-700 mt-2">
        ₹{car.pricePerDay} / day
      </p>

      {isUnavailable && (
        <p className="text-red-600 mt-2 font-semibold">
          🚫 Not available until: {car.availableFrom}
        </p>
      )}

      {!isUnavailable && (
        <>
          <div className="mt-4">
            <label className="block font-semibold mb-1">
              Number of days to book:
            </label>
            <input
              type="number"
              min="1"
              value={days}
              onChange={e => setDays(e.target.value)}
              className="border p-2 rounded w-32"
            />
          </div>

          <p className="mt-2 font-semibold">
            Total: ₹{car.pricePerDay * days}
          </p>

          <button
            onClick={handleBookNow}
            className="mt-4 bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
          >
            Book Now
          </button>
        </>
      )}
    </div>
  );
}
