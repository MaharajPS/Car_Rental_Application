import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCar } from "../services/api";

export default function AddCar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: "",
    pricePerDay: "",
    imageUrl: "",
    description: "",
    ownerId: user.id
  });

  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await addCar(car);
    alert("Car added successfully");
    navigate("/owner/manage-cars");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">Add New Car</h2>

      <input name="brand" placeholder="Brand" className="w-full border p-2 mb-3"
        onChange={handleChange} />

      <input name="model" placeholder="Model" className="w-full border p-2 mb-3"
        onChange={handleChange} />

      <input name="year" placeholder="Year" className="w-full border p-2 mb-3"
        onChange={handleChange} />

      <input name="pricePerDay" placeholder="Price per day" className="w-full border p-2 mb-3"
        onChange={handleChange} />

      <input name="imageUrl" placeholder="Image URL" className="w-full border p-2 mb-3"
        onChange={handleChange} />

      <textarea
        name="description"
        placeholder="Car description"
        className="w-full border p-2 mb-4"
        onChange={handleChange}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Add Car
      </button>
    </div>
  );
}
