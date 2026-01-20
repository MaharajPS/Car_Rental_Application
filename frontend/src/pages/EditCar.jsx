import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCarById, updateCar } from "../services/api";

export default function EditCar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);

  useEffect(() => {
    getCarById(id).then(res => setCar(res.data));
  }, [id]);

  if (!car) return <p>Loading...</p>;

  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    await updateCar(id, car);
    alert("Car updated successfully");
    navigate("/owner/manage-cars");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">Edit Car</h2>

      <input name="brand" value={car.brand} onChange={handleChange}
        className="w-full border p-2 mb-3"/>

      <input name="model" value={car.model} onChange={handleChange}
        className="w-full border p-2 mb-3"/>

      <input name="year" value={car.year} onChange={handleChange}
        className="w-full border p-2 mb-3"/>

      <input name="pricePerDay" value={car.pricePerDay}
        onChange={handleChange} className="w-full border p-2 mb-3"/>

      <textarea name="description" value={car.description}
        onChange={handleChange} className="w-full border p-2 mb-4"/>

      <button onClick={handleSave}
        className="bg-blue-600 text-white px-6 py-2 rounded">
        Save Changes
      </button>
    </div>
  );
}
