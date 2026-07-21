import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {

  const navigate = useNavigate();

  return (
    <section className="text-center py-28 px-8">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-7xl font-extrabold"
      >
        AI Business Intelligence
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-slate-400 text-xl mt-8 max-w-3xl mx-auto"
      >
        Ask questions about your Work Orders,
        Deals, Revenue and Pipeline.
        Get instant business insights powered by AI.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate("/dashboard")}
        className="mt-12 bg-blue-600 hover:bg-blue-700 px-10 py-5 rounded-2xl text-lg font-semibold"
      >
        Start Chatting
      </motion.button>

    </section>
  );
}

export default Hero;