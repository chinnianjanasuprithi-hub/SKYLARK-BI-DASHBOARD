const activities = [
  "Order Created",
  "Deal Closed",
  "Invoice Generated",
  "Customer Added",
  "Revenue Updated",
];

function RecentActivity() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-5">
        Recent Activity
      </h2>

      {activities.map((item, index) => (
        <div
          key={index}
          className="border-b border-gray-700 py-3"
        >
          ✅ {item}
        </div>
      ))}
    </div>
  );
}

export default RecentActivity;