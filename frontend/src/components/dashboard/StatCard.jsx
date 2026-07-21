function StatCard({ title, value }) {

  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg hover:scale-105 transition">

      <p className="text-gray-400 text-sm">
        {title}
      </p>

      <h2 className="text-3xl font-bold mt-3">
        {value}
      </h2>

      <p className="text-green-400 mt-3">
        ▲ +12% from last month
      </p>

    </div>
  );
}

export default StatCard;