import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Dummy stats for demo
  const stats = [
    { title: "Tasks Completed", value: 12 },
    { title: "Pending Tasks", value: 3 },
    { title: "Notifications", value: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-500 text-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10">
          <div>
            <h1 className="text-5xl font-bold mb-2 drop-shadow-lg">
              Welcome, {user?.name || "User"} 🎉
            </h1>
            <p className="text-lg opacity-90">{user?.email || "d@identitick.com"}</p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 md:mt-0 bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
          >
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-lg text-center transition transform hover:scale-105"
            >
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="mt-2 text-sm">{stat.title}</p>
            </div>
          ))}
        </div>

        {/* Action Section */}
        <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4 text-purple-100">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <button className="bg-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition">
              Create Task
            </button>
            <button className="bg-green-500 px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition">
              View Reports
            </button>
            <button className="bg-pink-500 px-4 py-2 rounded-lg font-medium hover:bg-pink-600 transition">
              Notifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


