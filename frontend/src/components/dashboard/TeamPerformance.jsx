const employees = [
  { name: "John", performance: 95 },
  { name: "Emma", performance: 90 },
  { name: "Sophia", performance: 88 },
  { name: "David", performance: 82 },
  { name: "Michael", performance: 78 },
];

function TeamPerformance() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-6">
        Team Performance
      </h2>

      {employees.map((emp, index) => (
        <div key={index} className="mb-5">
          <div className="flex justify-between mb-2">
            <span>{emp.name}</span>
            <span>{emp.performance}%</span>
          </div>

          <div className="w-full bg-gray-700 h-3 rounded-full">
            <div
              className="bg-blue-500 h-3 rounded-full"
              style={{ width: `${emp.performance}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TeamPerformance;