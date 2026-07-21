function RevenueGoal() {
  const progress = 90;

  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold text-white mb-5">
        Revenue Goal
      </h2>

      <div className="w-full bg-gray-700 rounded-full h-4">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex justify-between mt-4 text-gray-300">
        <span>$1.8M</span>
        <span>$2.0M</span>
      </div>

      <p className="mt-4 text-green-400 font-bold">
        {progress}% Completed
      </p>
    </div>
  );
}

export default RevenueGoal;