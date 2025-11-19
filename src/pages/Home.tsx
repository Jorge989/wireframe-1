import Hero from "../components/Hero";
import SectionBlock from "../components/Section";
import FeaturesSection from "../components/FetureSection";
import Benefits from "../components/Benefits";
import CallToAction from "../components/CallToAction";

export default function Home() {
  return (
    <>
      <div className="pt-20">
        {" "}
        {/* espaço por causa do header fixo */}
        <Hero />
        <SectionBlock />
        <FeaturesSection />
        <Benefits />
        <CallToAction />
        <section className="w-full py-16 bg-white">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-500 uppercase tracking-widest text-sm">
              Empresas que confiam em nós
            </p>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-8 opacity-70">
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          </div>
        </section>
        <section className="w-full py-24 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-semibold text-gray-900">
              O que nossos clientes dizem
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Depoimentos de quem já trabalhou conosco e teve resultados reais.
            </p>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "João Silva",
                  role: "CEO - Empresa X",
                  text: "Excelente serviço! Transformou totalmente nosso processo.",
                },
                {
                  name: "Maria Oliveira",
                  role: "Marketing - Empresa Y",
                  text: "Profissionais competentes e super atenciosos com os detalhes.",
                },
                {
                  name: "Carlos Souza",
                  role: "CTO - Empresa Z",
                  text: "Entrega rápida e resultados consistentes. Recomendo!",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <p className="text-gray-600 italic">"{item.text}"</p>
                  <h4 className="mt-4 font-semibold text-gray-900">
                    {item.name}
                  </h4>
                  <p className="text-gray-500 text-sm">{item.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
