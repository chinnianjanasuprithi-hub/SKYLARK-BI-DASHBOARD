import {
  LayoutDashboard,
  BarChart3,
  MessageSquare,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 border-r border-gray-800 text-white p-6">
      <h1 className="text-3xl font-bold text-blue-400 mb-10">
        Skylark BI
      </h1>

      <nav className="space-y-3">
        <Link
          to="/"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <BarChart3 size={20} />
          Analytics
        </Link>

        <Link
          to="/"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <MessageSquare size={20} />
          AI Assistant
        </Link>

        <Link
          to="/settings"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition"
        >
          <Settings size={20} />
          Settings
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;