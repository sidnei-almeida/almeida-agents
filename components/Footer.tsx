export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-background">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 md:gap-12">
          <div className="max-w-xs">
            <p className="text-foreground font-semibold text-lg mb-3">
              Almeida <span className="text-accent">&</span> Agents
            </p>
            <p className="text-muted text-sm leading-relaxed">
              Automação e agentes de IA sob medida para pequenas empresas que
              querem operar melhor e crescer sem travar.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 text-sm w-full md:w-auto">
            <div>
              <p className="text-foreground font-medium mb-4">Serviços</p>
              <ul className="flex flex-col text-muted">
                {["Agentes de IA", "Automações", "Dashboards", "Integrações"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#servicos"
                        className="block py-1.5 hover:text-foreground transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <p className="text-foreground font-medium mb-4">Empresa</p>
              <ul className="flex flex-col text-muted">
                {[
                  { href: "#como-funciona", label: "Como funciona" },
                  { href: "#faq", label: "FAQ" },
                  { href: "#contato", label: "Contato" },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block py-1.5 hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-foreground font-medium mb-4">Legal</p>
              <ul className="flex flex-col text-muted">
                <li>
                  <a
                    href="/privacidade"
                    className="block py-1.5 hover:text-foreground transition-colors"
                  >
                    Privacidade
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>© {year} Almeida & Agents. Todos os direitos reservados.</p>
          <p>Feito com cuidado no Brasil 🇧🇷</p>
        </div>
      </div>
    </footer>
  );
}
