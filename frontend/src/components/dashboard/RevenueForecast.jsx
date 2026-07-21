function RevenueForecast() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6">
        Revenue Forecast
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span>Current Revenue</span>
          <span className="font-bold text-green-400">$1.8M</span>
        </div>

        <div className="flex justify-between">
          <span>Forecast</span>
          <span className="font-bold text-blue-400">$2.1M</span>
        </div>

        <div className="flex justify-between">
          <span>Growth</span>
          <span className="font-bold text-green-400">+16%</span>
        </div>
      </div>
    </div>
  );
}

export default RevenueForecast;