const customers = [
  "Amazon",
  "Google",
  "Microsoft",
  "Tesla",
  "Infosys",
];

function TopCustomers() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-5">
        Top Customers
      </h2>

      {customers.map((customer, index) => (
        <div
          key={index}
          className="flex justify-between border-b border-gray-700 py-3"
        >
          <span>{customer}</span>
          <span className="text-green-400">Active</span>
        </div>
      ))}
    </div>
  );
}

export default TopCustomers;