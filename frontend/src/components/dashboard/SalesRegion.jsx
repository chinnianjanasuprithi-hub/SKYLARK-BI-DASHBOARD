const regions = [
  { region: "North", sales: "$450K" },
  { region: "South", sales: "$380K" },
  { region: "East", sales: "$420K" },
  { region: "West", sales: "$500K" },
  { region: "International", sales: "$610K" },
];

function SalesRegion() {
  return (
    <div className="bg-gray-900 rounded-xl p-6 shadow-lg">
      <h2 className="text-xl font-bold mb-6">
        Sales by Region
      </h2>

      {regions.map((item, index) => (
        <div
          key={index}
          className="flex justify-between border-b border-gray-700 py-3"
        >
          <span>{item.region}</span>
          <span className="text-green-400">{item.sales}</span>
        </div>
      ))}
    </div>
  );
}

export default SalesRegion;