function CarList({ cars, onDeleteCar }) {
  return (
    <div>
      <h2>Car List</h2>
      {cars.length === 0 ? (
        <p>No cars added yet.</p>
      ) : (
        cars.map((car, index) => (
          <div key={index}>
            <h3>{car.name}</h3>
            <p>Brand: {car.brand}</p>
            <p>Price: ${car.price}</p>
            <button onClick={() => onDeleteCar(index)} className="w-full bg-red-600 text-2xl mb-4 rounded">
                Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CarList;
