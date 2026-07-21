const notifications = [
  "Revenue increased by 12%",
  "5 new deals created",
  "Pipeline reached 82%",
  "Payment received",
];

function Notifications() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-5">
        Notifications
      </h2>

      {notifications.map((item, index) => (
        <div
          key={index}
          className="border-b border-gray-700 py-3"
        >
          🔔 {item}
        </div>
      ))}
    </div>
  );
}

export default Notifications;