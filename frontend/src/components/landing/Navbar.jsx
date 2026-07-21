import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="w-full flex justify-between items-center px-10 py-6 border-b border-slate-800 bg-slate-950">

      {/* Logo */}
      <div
        className="text-3xl font-bold text-blue-500 cursor-pointer"
        onClick={() => navigate("/")}
      >
        Skylark BI
      </div>

      {/* Navigation */}
      <div className="hidden md:flex gap-8 text-slate-300 font-medium">
        <a href="#" className="hover:text-blue-400 transition">
          Home
        </a>

        <a href="#" className="hover:text-blue-400 transition">
          Features
        </a>

        <a href="#" className="hover:text-blue-400 transition">
          About
        </a>
      </div>

      {/* Launch Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
      >
        Launch AI
      </button>

    </nav>
  );
}

export default Navbar;