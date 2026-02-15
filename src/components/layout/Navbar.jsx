import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          🚗 CarMarket
        </Link>

        <div className="space-x-6">
          <Link to="/cars" className="text-gray-700 hover:text-blue-600">
            Cars
          </Link>
          <Link to="/login" className="text-gray-700 hover:text-blue-600">
            Login
          </Link>
          <Link
            to="/register"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Register
          </Link>
          <Link
            to="/add-car"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Add Car
          </Link>
          <Link 
          to="/dashoard">
          Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
