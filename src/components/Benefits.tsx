import { motion } from "framer-motion";

export default function Benefits() {
  return (
    <section className="w-full py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900">
          Por que escolher a gente?
        </h2>
        <p className="text-gray-600 mt-4">
          Benefícios claros e diretos que agregam confiança e valor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            viewport={{ once: true }}
            className="p-8 rounded-xl shadow-sm border border-gray-200 bg-gray-50"
          >
            <div className="w-14 h-14 bg-gray-300 rounded-lg mx-auto"></div>
            <h3 className="mt-6 text-xl font-semibold">Lorem ipsum</h3>
            <p className="text-gray-600 mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
