import { useParams } from "react-router-dom";
import cars from "../data/cars";

export default function CarDetails() {
    const { id } = useParams();
    const car = cars.find((c) => c.id === parseInt(id));

    if (!car) return <p>Car not found</p>;

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
         <div className="grid md:grid-cols-2 gap-8">
            <img
            src={car.image}
            alt={car.title}
            className="w-full h-80 object-cover rounded-lg mb-6"             
            />
            <div>
                  <h2 className="text-3xl font-bold mb-2">{car.title}</h2>
                   <p className="text-gray-600 mb-2">
                    {car.brand} . {car.year}
                   </p>
                   <p className="text-blue-600 text-3xl font-bold mb-6">
                    ${car.price}
                   </p>
                   <p className="mb-6">
                    {car.description}
                    </p>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                        Contact Seller
                    </button>
            </div>
         </div>
        </div>
    );
}