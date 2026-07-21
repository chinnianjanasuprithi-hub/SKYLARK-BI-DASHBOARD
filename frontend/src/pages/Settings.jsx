import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

function Settings() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-8 space-y-8">
        <Topbar />

        <div>
          <h1 className="text-4xl font-bold">Settings</h1>
          <p className="text-gray-400 mt-2">
            Manage your account and dashboard preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Profile */}
          <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-5">Profile</h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Admin Name"
                className="w-full bg-gray-800 rounded-lg p-3 outline-none"
              />

              <input
                type="email"
                placeholder="admin@company.com"
                className="w-full bg-gray-800 rounded-lg p-3 outline-none"
              />

              <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg">
                Save Profile
              </button>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-5">Preferences</h2>

            <div className="space-y-5">

              <label className="flex justify-between">
                <span>Email Notifications</span>
                <input type="checkbox" defaultChecked />
              </label>

              <label className="flex justify-between">
                <span>Dark Mode</span>
                <input type="checkbox" defaultChecked />
              </label>

              <label className="flex justify-between">
                <span>Auto Refresh</span>
                <input type="checkbox" />
              </label>

            </div>
          </div>

        </div>

        {/* Security */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-5">
            Security
          </h2>

          <button className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg">
            Change Password
          </button>
        </div>

      </main>
    </div>
  );
}

export default Settings;