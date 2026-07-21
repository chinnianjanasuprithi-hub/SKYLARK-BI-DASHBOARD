import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import StatCard from "../components/dashboard/StatCard";

import RevenueChart from "../components/charts/RevenueChart";
import DealsPieChart from "../components/charts/DealsPieChart";
import SalesBarChart from "../components/charts/SalesBarChart";

import QuickStats from "../components/dashboard/QuickStats";
import RevenueGoal from "../components/dashboard/RevenueGoal";
import RevenueForecast from "../components/dashboard/RevenueForecast";

import RecentTransactions from "../components/dashboard/RecentTransactions";
import RecentOrders from "../components/dashboard/RecentOrders";

import TopCustomers from "../components/dashboard/TopCustomers";
import Notifications from "../components/dashboard/Notifications";

import RecentActivity from "../components/dashboard/RecentActivity";
import TeamPerformance from "../components/dashboard/TeamPerformance";
import SalesRegion from "../components/dashboard/SalesRegion";
import BusinessInsights from "../components/dashboard/BusinessInsights";

import ChatWindow from "../components/chat/ChatWindow";
import Footer from "../components/dashboard/Footer";

function Dashboard() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Sidebar />

      <main className="ml-64 p-8 space-y-8">

        {/* Top Navigation */}
        <Topbar />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard title="Revenue" value="$1.8M" />
          <StatCard title="Deals" value="145" />
          <StatCard title="Pipeline" value="82%" />
          <StatCard title="Work Orders" value="312" />
        </div>

        {/* Quick Statistics */}
        <QuickStats />

        {/* Revenue & Deals */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <RevenueChart />
          <DealsPieChart />
        </div>

        {/* Sales & Goal */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <SalesBarChart />
          <RevenueGoal />
        </div>

        {/* Forecast & AI Insights */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <RevenueForecast />
          <BusinessInsights />
        </div>

        {/* Transactions */}
        <RecentTransactions />

        {/* Orders */}
        <RecentOrders />

        {/* Customers & Notifications */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <TopCustomers />
          <Notifications />
        </div>

        {/* Activity */}
        <RecentActivity />

        {/* Team Performance & Sales Region */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <TeamPerformance />
          <SalesRegion />
        </div>

        {/* AI Chat */}
        <ChatWindow />

        {/* Footer */}
        <Footer />

      </main>
    </div>
  );
}

export default Dashboard;