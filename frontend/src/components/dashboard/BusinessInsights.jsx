import { Brain } from "lucide-react";

function BusinessInsights() {
  const insights = [
    "Revenue increased by 12% compared to last month.",
    "Pipeline health is strong at 82%.",
    "5 high-value deals require follow-up.",
    "Expected revenue next month: $2.1M.",
    "Customer retention improved by 8%.",
  ];

  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-5">
        <Brain className="text-blue-400" size={28} />
        <h2 className="text-2xl font-bold">AI Business Insights</h2>
      </div>

      <div className="space-y-4">
        {insights.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition"
          >
            📈 {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BusinessInsights;