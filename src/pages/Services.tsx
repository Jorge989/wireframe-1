import { motion } from "framer-motion";

export default function Services() {
  return (
    <div className="pt-20 w-full">
      {/* HERO */}
      <section className="w-full bg-gray-100 py-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-gray-900"
          >
            Nossos Serviços
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Explore o que oferecemos para transformar seu negócio e experiência.
          </motion.p>
        </div>
      </section>

      {/* GRID DE SERVIÇOS */}
      <section className="w-full py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Consultoria",
              text: "Orientação estratégica para otimizar processos e resultados.",
            },
            {
              title: "Desenvolvimento",
              text: "Soluções personalizadas em tecnologia e software.",
            },
            {
              title: "Design",
              text: "Criação de interfaces e experiências visuais envolventes.",
            },
            {
              title: "Marketing Digital",
              text: "Campanhas e estratégias para engajar seu público.",
            },
            {
              title: "Treinamentos",
              text: "Capacitação da equipe com foco em resultados reais.",
            },
            {
              title: "Suporte",
              text: "Acompanhamento e resolução de problemas contínua.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="h-12 w-12 bg-gray-200 rounded-full mb-4 flex items-center justify-center text-gray-600">
                {/* Placeholder para ícone */}
                <span className="font-bold">{index + 1}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="w-full py-24 px-6 bg-gray-100 text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold text-gray-900"
        >
          Quer impulsionar seu projeto?
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-gray-600"
        >
          Entre em contato e descubra como podemos ajudar.
        </motion.p>

        <motion.a
          href="#contato"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="inline-block mt-8 px-8 py-3 bg-gray-900 text-white rounded-xl shadow hover:opacity-90 transition"
        >
          Fale conosco
        </motion.a>
      </section>

      {/* SEÇÃO DE PROCESSO / WIRE */}
      <section className="w-full py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-semibold text-gray-900"
          >
            Nosso Processo
          </motion.h2>

          <div className="mt-16 relative grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                step: "Ideação",
                desc: "Transformamos ideias em soluções claras.",
              },
              {
                step: "Planejamento",
                desc: "Estratégia definida com metas objetivas.",
              },
              {
                step: "Execução",
                desc: "Entrega de resultados de forma ágil e eficaz.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="p-8 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="h-12 w-12 bg-gray-200 rounded-full mb-4 flex items-center justify-center text-gray-600">
                  {i + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {item.step}
                </h3>
                <p className="mt-4 text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
