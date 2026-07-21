const transactions = [
  {
    customer: "Amazon",
    amount: "$25,000",
    status: "Paid",
    date: "21 Jul",
  },
  {
    customer: "Google",
    amount: "$18,500",
    status: "Pending",
    date: "20 Jul",
  },
  {
    customer: "Tesla",
    amount: "$32,200",
    status: "Paid",
    date: "19 Jul",
  },
  {
    customer: "Microsoft",
    amount: "$15,400",
    status: "Failed",
    date: "18 Jul",
  },
];

function RecentTransactions() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-5">
        Recent Transactions
      </h2>

      <table className="w-full">
        <thead>
          <tr className="text-left text-gray-400">
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item, index) => (
            <tr
              key={index}
              className="border-t border-gray-700 h-12"
            >
              <td>{item.customer}</td>
              <td>{item.amount}</td>
              <td>{item.status}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTransactions;