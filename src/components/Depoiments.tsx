import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="w-full py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-900">
          O que nossos clientes dizem
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm"
          >
            <p className="text-gray-700 italic">
              “Lorem ipsum dolor sit amet consectetur adipisicing elit.”
            </p>

            <div className="flex items-center mt-4 gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300"></div>
              <div>
                <p className="text-gray-900 font-semibold">Nome da Pessoa</p>
                <p className="text-gray-500 text-sm">Cliente real</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
