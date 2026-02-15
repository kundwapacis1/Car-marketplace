import { useState } from "react";

export default function AddCarForm({ onAddCar }) {
    const [name, setName] = useState("");
    const [brand, setBrand] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newCar = { name, brand, price };
        onAddCar(newCar);

        setName("");
        setBrand("");
        setPrice("");
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-4">Add Car</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
            <input
                type="text"
                placeholder="Car Name"
                className="w-full border p-2 mb-3 rounded"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="text"
                placeholder="Brand"
                className="w-full border p-2 mb-3 rounded"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
            />
            <input
                type="number"
                placeholder="Price"
                className="w-full border p-2  mb-3 rounded "
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 mb-3 rounded ">Add Car</button>
        </form>
        </div>
    );
}
