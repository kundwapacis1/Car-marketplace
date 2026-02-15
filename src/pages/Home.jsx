import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
            <h1 className="text-4xl font-bold mb-6">🚗 Find Your Dream Car 🚗</h1>
            <p className="text-gray-600 mb-8">
                Buy, Sell and Rent cars easily and safety
            </p>
            <div className="space-x-4">
                <Link 
                to="/cars"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                Browse Cars
                </Link>
                <Link
                to="/registr"
                className="bg-gray-800 text-white px-6 py-2 rounded-lg"                
                >Get Started</Link>
            </div>
        </div >
    );
}