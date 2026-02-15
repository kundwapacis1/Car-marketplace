import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      
      <img
        src={car.image}
        alt={car.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{car.title}</h3>

        <p className="text-gray-600 mb-2">
          {car.brand} • {car.year}
        </p>

        <p className="text-blue-600 font-bold text-xl mb-3">
          ${car.price}
        </p>

        <Link
          to={`/cars/${car.id}`}
          className="block text-center bg-blue-600 text-white py-2 rounded-lg"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
