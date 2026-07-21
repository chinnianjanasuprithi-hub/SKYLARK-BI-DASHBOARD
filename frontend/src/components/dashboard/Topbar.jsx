import {
  Search,
  Download,
  Bell,
  Sun,
  UserCircle,
} from "lucide-react";

function Topbar() {
  return (
    <div className="flex justify-between items-center bg-gray-900 p-5 rounded-xl shadow-lg">

      {/* Left Section */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Skylark BI Dashboard
        </h1>

        <p className="text-gray-400 mt-1">
          Business Intelligence & Analytics
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="flex items-center bg-gray-800 px-4 py-2 rounded-lg">

          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none ml-3 text-white placeholder-gray-400 w-48"
          />

        </div>

        {/* Filters */}

        <button className="bg-blue-600 px-3 py-2 rounded-lg hover:bg-blue-700">
          Today
        </button>

        <button className="bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700">
          Weekly
        </button>

        <button className="bg-gray-800 px-3 py-2 rounded-lg hover:bg-gray-700">
          Monthly
        </button>

        {/* Export */}

        <button className="flex items-center gap-2 bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700">

          <Download size={18} />

          Export

        </button>

        {/* Notification */}

        <button className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700">

          <Bell />

        </button>

        {/* Theme */}

        <button className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700">

          <Sun />

        </button>

        {/* Profile */}

        <div className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg">

          <UserCircle />

          <span>Admin</span>

        </div>

      </div>

    </div>
  );
}

export default Topbar;