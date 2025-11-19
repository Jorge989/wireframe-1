export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 py-16 px-6 border-t border-gray-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo + descrição */}
        <div>
          <h3 className="text-xl font-semibold">Logo</h3>
          <p className="text-gray-600 mt-4">
            Uma pequena descrição sobre sua marca ou empresa.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Links</h4>
          <ul className="space-y-2 text-gray-600">
            {["Home", "Sobre", "Serviços", "Contato"].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-gray-900 transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Suporte */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Suporte</h4>
          <ul className="space-y-2 text-gray-600">
            {["FAQ", "Ajuda", "Privacidade", "Termos"].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-gray-900 transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contato */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-4">Contato</h4>
          <ul className="space-y-2 text-gray-600">
            {["email@empresa.com", "(11) 99999-9999", "São Paulo, SP"].map(
              (item) => (
                <li
                  key={item}
                  className="cursor-pointer hover:text-gray-900 transition"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-14">
        © 2025 Sua Empresa — Todos os direitos reservados.
      </div>
    </footer>
  );
}
