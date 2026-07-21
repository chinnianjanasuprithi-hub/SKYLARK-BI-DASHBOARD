import Topbar from "../components/dashboard/Topbar";
import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";

import RevenueChart from "../components/charts/RevenueChart";
import SalesBarChart from "../components/charts/SalesBarChart";
import DealsPieChart from "../components/charts/DealsPieChart";

function Analytics() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-8 space-y-8">
        <Topbar />

        <div>
          <h1 className="text-4xl font-bold">
            Analytics Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Business analytics and performance metrics
          </p>
        </div>

        {/* Analytics KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard title="Revenue Growth" value="+12%" />
          <StatCard title="Profit Margin" value="38%" />
          <StatCard title="Customer Growth" value="+245" />
          <StatCard title="ROI" value="145%" />
        </div>

        {/* Revenue & Sales */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <RevenueChart />
          <SalesBarChart />
        </div>

        {/* Deals */}
        <DealsPieChart />
      </main>
    </div>
  );
}

export default Analytics;