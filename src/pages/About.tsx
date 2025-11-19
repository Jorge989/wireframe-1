import { motion } from "framer-motion";

export default function About() {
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
            Sobre Nós
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Conheça mais sobre nossa trajetória, valores e propósito.
          </motion.p>
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="w-full py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-semibold text-gray-900"
          >
            Nossa jornada
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Somos uma empresa comprometida em entregar produtos e experiências
            que fazem a diferença. Desde o início, nosso foco sempre foi a
            excelência, inovação e respeito às pessoas. Crescemos com base em
            relações sólidas e um propósito claro: criar valor real.
          </motion.p>
        </div>
      </section>

      {/* MISSÃO / VISÃO / VALORES */}
      <section className="w-full py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              title: "Missão",
              text: "Entregar soluções que transformam a vida dos nossos clientes.",
            },
            {
              title: "Visão",
              text: "Ser referência em qualidade, inovação e experiência.",
            },
            {
              title: "Valores",
              text: "Transparência, respeito, ética e compromisso diário.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* IMAGEM + TEXTO */}
      <section className="w-full py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Imagem mock */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full h-72 bg-gray-200 rounded-xl"
          ></motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900">
              Construindo o futuro com propósito
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Acreditamos no poder da inovação e da responsabilidade. Cada
              projeto que desenvolvemos traz nossa marca: atenção ao detalhe,
              cuidado com o cliente e foco no resultado. Estamos sempre
              evoluindo.
            </p>
          </motion.div>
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
          Quer saber mais?
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-gray-600"
        >
          Entre em contato e fale com nossa equipe.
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

      {/* TIMELINE — versão aprimorada */}
      <section className="w-full py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-semibold text-gray-900 text-center"
          >
            Nossa História
          </motion.h2>

          <div className="relative mt-16">
            {/* Linha central com gradiente */}
            <div
              className="absolute left-1/2 top-0 h-full w-[3px] 
                      bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 
                      rounded-full -translate-x-1/2"
            ></div>

            <div className="space-y-16">
              {[
                {
                  year: "2018",
                  text: "Iniciamos a empresa com propósito claro e muita vontade de transformar.",
                },
                {
                  year: "2020",
                  text: "Expandimos nossas soluções e conquistamos novos mercados.",
                },
                {
                  year: "2022",
                  text: "Focamos em inovação e tecnologia para acelerar nosso impacto.",
                },
                {
                  year: "2024",
                  text: "Nos tornamos referência pela qualidade, design e experiência entregue.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:w-1/2 p-6 rounded-xl shadow-sm bg-white -m-8
                        ${
                          i % 2 === 0
                            ? "md:ml-auto md:text-left"
                            : "md:mr-auto md:text-right"
                        }`}
                >
                  {/* Ponto na linha com efeito glow */}
                  <div
                    className={`
                absolute top-6 h-5 w-5 rounded-full border-4 border-white bg-gray-400 shadow-md
                ${
                  i % 2 === 0
                    ? "-left-7 md:-left-[13px]"
                    : "-right-7 md:-right-[13px]"
                }
              `}
                  ></div>

                  <h3 className="text-xl font-bold text-gray-900">
                    {item.year}
                  </h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
