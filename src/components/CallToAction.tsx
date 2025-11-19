import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="w-full py-24 px-6 bg-gray-900 text-white text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl font-bold">Pronto para começar?</h2>
        <p className="mt-4 text-gray-300">
          Entre agora e descubra como podemos ajudar você a transformar sua
          presença digital.
        </p>

        <button className="mt-8 px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl shadow-md hover:bg-gray-200 transition">
          Fale com a gente
        </button>
      </motion.div>
    </section>
  );
}
