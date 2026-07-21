import { Database, Brain, BarChart3 } from "lucide-react";

function Features() {

  const cards = [
    {
      icon: <Database size={40} />,
      title: "Monday.com Integration",
      desc: "Connect directly with your boards."
    },
    {
      icon: <Brain size={40} />,
      title: "AI Intelligence",
      desc: "Ask business questions naturally."
    },
    {
      icon: <BarChart3 size={40} />,
      title: "Business Analytics",
      desc: "Generate instant reports and insights."
    }
  ];

  return (
    <section className="py-20 px-10">

      <div className="grid md:grid-cols-3 gap-8">

        {cards.map((card, index) => (

          <div
            key={index}
            className="bg-slate-900 rounded-3xl p-10 border border-slate-800 hover:border-blue-500 transition"
          >

            <div className="text-blue-400 mb-6">
              {card.icon}
            </div>

            <h2 className="text-2xl font-bold mb-4">
              {card.title}
            </h2>

            <p className="text-slate-400">
              {card.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;