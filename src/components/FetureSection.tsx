import { motion } from "framer-motion";

export default function FeaturesSection() {
  return (
    <section className="w-full py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* CARD 1 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col"
        >
          <div className="w-full h-48 bg-gray-200 rounded-xl"></div>

          <h3 className="mt-4 text-xl font-semibold text-gray-900">
            Lorem ipsum
          </h3>

          <p className="mt-2 text-gray-600">
            Lorem ipsum dolor sit amet consectetur. Lorem dolor cometeque
            macotur adipisicing elit nonoser doata.
          </p>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col"
        >
          <div className="w-full h-48 bg-gray-200 rounded-xl"></div>

          <h3 className="mt-4 text-xl font-semibold text-gray-900">
            Lorem ipsum
          </h3>

          <p className="mt-2 text-gray-600">
            Lorem ipsum dolor sit amet consectetur. Lorem dolor sctem dumtum,
            consectetur adipisicing elit. contims dolas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
