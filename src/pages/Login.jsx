export default function Login() {
    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-4"> Login</h2>
            <input
            type="email"
            placeholder="email"
            className="w-fll border p-2 mb-3 rounded"
             />
             <input
             type="password"
             placeholder="password"
             className="w-full border p-2 mb-3 rounded"
             />
             <button className="w-full bg-blue-600 text-white py-2 rounded">
                Login
             </button>
        </div>
    )
}