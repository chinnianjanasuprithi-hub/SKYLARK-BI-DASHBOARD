import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const data = [
  {
    month: "Jan",
    revenue: 120
  },
  {
    month: "Feb",
    revenue: 150
  },
  {
    month: "Mar",
    revenue: 180
  },
  {
    month: "Apr",
    revenue: 220
  },
  {
    month: "May",
    revenue: 250
  },
  {
    month: "Jun",
    revenue: 290
  },
  {
    month: "Jul",
    revenue: 330
  }
];

function RevenueChart() {
  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Revenue Overview
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />

          <XAxis
            dataKey="month"
            stroke="#D1D5DB"
          />

          <YAxis
            stroke="#D1D5DB"
          />

          <Tooltip />

          <Legend />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3B82F6"
            strokeWidth={4}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default RevenueChart;