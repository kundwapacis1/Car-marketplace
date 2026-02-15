
import { useState } from "react";
import AddCar from "./AddCar";
import CarList from "./CarList";

export default function Dashboard() {
  const [cars, setCars] = useState([]);

  const addCar = (newCar) => {
    setCars([...cars, newCar]);
  };
  const deleteCar = (indexToDelete) => {
    const updatedCars = cars.filter((_, index) => index !== indexToDelete);
    setCars(updatedCars);
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <AddCar onAddCar={addCar} />
      <CarList cars={cars} onDeleteCar={deleteCar} />
    </div>
  );
}


