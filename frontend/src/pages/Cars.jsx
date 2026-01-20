import { useEffect, useState } from "react";
import { getAllCars } from "../services/api";
import CarCard from "../components/CarCard";
import SearchBar from "../components/SearchBar";

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllCars().then(res => setCars(res.data));
  }, []);

  const filtered = cars.filter(c =>
    c.brand.toLowerCase().includes(search.toLowerCase()) ||
    c.model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <SearchBar setSearch={setSearch} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map(car => <CarCard key={car.id} car={car} />)}
      </div>
    </div>
  );
}
