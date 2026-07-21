function QuickStats() {

    const stats = [
        { title: "Total Customers", value: "2,540" },
        { title: "New Leads", value: "245" },
        { title: "Invoices", value: "526" },
        { title: "Profit", value: "$850K" },
    ];

    return (

        <div className="grid grid-cols-4 gap-6 mt-8">

            {stats.map((item, index) => (

                <div
                    key={index}
                    className="bg-gray-900 rounded-xl p-6 shadow-lg"
                >

                    <h3 className="text-gray-400">
                        {item.title}
                    </h3>

                    <p className="text-3xl font-bold mt-3">
                        {item.value}
                    </p>

                </div>

            ))}

        </div>

    );

}

export default QuickStats;