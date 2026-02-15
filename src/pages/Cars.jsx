import { useState } from "react";
import cars from "../data/cars";
import CarCard from "../components/ui/CarCard";

export default function Cars() {
  const [search, setSearch] = useState("");

  const filteredCars = cars.filter((car) =>
    car.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Available Cars</h2>

      <input
        type="text"
        placeholder="Search cars..."
        className="w-full border p-2 mb-6 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}
