import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white px-4">
      <h1 className="text-5xl font-extrabold mb-6 text-center drop-shadow-lg">
        Welcome to IdentiTick🔒
      </h1>
      <p className="mb-8 text-center text-lg drop-shadow">
        Your identity verification platform made simple and secure✅!
      </p>
      <div className="flex gap-6">
        <Link
          to="/login"
          className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          👉Login
        </Link>
        <Link
          to="/register"
          className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
        >
          👉Register
        </Link>
      </div>
    </div>
  );
}

