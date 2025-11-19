import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden flex items-center justify-center bg-black">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover opacity-80"
        src="https://assets.mixkit.co/videos/preview/mixkit-minimal-ui-wireframe-animation-2607-large.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Your Video Here
        </h1>

        <p className="mt-4 text-white/80 text-lg md:text-xl drop-shadow">
          Your subtitle or product message goes here.
        </p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-6 px-8 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-full backdrop-blur-sm shadow-lg transition"
        >
          Your Button Here
        </motion.button>
      </motion.div>
    </section>
  );
}
