const orders = [
  {
    id: "ORD001",
    customer: "Amazon",
    status: "Completed",
  },
  {
    id: "ORD002",
    customer: "Google",
    status: "Pending",
  },
  {
    id: "ORD003",
    customer: "Tesla",
    status: "Completed",
  },
  {
    id: "ORD004",
    customer: "Infosys",
    status: "Processing",
  },
];

function RecentOrders() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-5">
        Recent Orders
      </h2>

      <table className="w-full">
        <thead>
          <tr className="text-left text-gray-400">
            <th>Order ID</th>
            <th>Customer</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr
              key={index}
              className="border-t border-gray-700 h-12"
            >
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentOrders;