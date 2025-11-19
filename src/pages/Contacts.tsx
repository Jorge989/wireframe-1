import { motion } from "framer-motion";

export default function Contacts() {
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
            Fale Conosco
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Entre em contato para dúvidas, sugestões ou solicitações de
            serviços.
          </motion.p>
        </div>
      </section>

      {/* FORMULÁRIO + CONTATO */}
      <section className="w-full py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Formulário */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-xl shadow-sm"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Envie sua mensagem
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Seu nome"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <input
                type="email"
                placeholder="Seu email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <input
                type="text"
                placeholder="Assunto"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <textarea
                placeholder="Mensagem"
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-gray-900 text-white p-3 rounded-xl shadow hover:opacity-90 transition"
              >
                Enviar Mensagem
              </button>
            </div>
          </motion.form>

          {/* Informações de Contato */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 p-8 rounded-xl shadow-sm"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Informações de Contato
            </h3>
            <p className="text-gray-600 mb-4">
              <strong>Telefone:</strong> +55 (11) 99999-9999
            </p>
            <p className="text-gray-600 mb-4">
              <strong>Email:</strong> contato@seudominio.com
            </p>
            <p className="text-gray-600 mb-4">
              <strong>Endereço:</strong> Rua Exemplo, 123 - São Paulo, SP
            </p>

            {/* Redes sociais */}
            <div className="mt-6 flex space-x-4">
              <a
                href="#"
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                {/* ícone placeholder */}F
              </a>
              <a
                href="#"
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                T
              </a>
              <a
                href="#"
                className="p-3 bg-gray-200 rounded-full hover:bg-gray-300 transition"
              >
                L
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAPA FICTÍCIO */}
      <section className="w-full py-24 px-6 bg-gray-100 text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold text-gray-900 mb-6"
        >
          Localização
        </motion.h3>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-80 bg-gray-300 rounded-xl"
        >
          {/* Aqui você pode colocar um iframe do Google Maps futuramente */}
        </motion.div>
      </section>
    </div>
  );
}
