import { useEffect, useState } from "react";
import { getOwnerCars, deleteCar } from "../services/api";
import { useNavigate } from 'react-router-dom'; 


export default function ManageCars() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [cars, setCars] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    getOwnerCars(user.id).then(res => setCars(res.data));
  }, []);

  const handleDelete = async (id) => {
    await deleteCar(id);
    setCars(cars.filter(c => c.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Cars</h2>

      {cars.length === 0 ? (
        <p>You haven't added any cars yet.</p>
      ) : (
        cars.map(car => (
          <div key={car.id} className="bg-white p-4 shadow mb-3 rounded flex justify-between">
            <div>
              <p className="font-bold">{car.brand} {car.model}</p>
              <p>₹{car.pricePerDay} / day</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(`/owner/edit-car/${car.id}`)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(car.id)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>

        ))
      )}
    </div>
  );
}
