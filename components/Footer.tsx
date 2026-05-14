import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#exemplos", label: "Exemplos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
  { href: "/privacidade", label: "Privacidade" },
] as const;

const linkClass =
  "text-muted/88 hover:text-accent transition-colors duration-200 text-[0.8125rem] sm:text-sm whitespace-nowrap";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-background">
      <div className="max-w-6xl mx-auto px-6 py-7 md:py-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-x-8 lg:gap-y-0">
          <div className="min-w-0 lg:max-w-[min(100%,24rem)] xl:max-w-lg">
            <Link
              href="/"
              className="inline-block w-[min(100%,11.25rem)] sm:w-48 md:w-52 lg:w-[13.25rem]"
            >
              <Image
                src="/logo_horizontal.png"
                alt="Almeida & Nunes Tech"
                width={2172}
                height={226}
                sizes="(max-width: 640px) 200px, (max-width: 1024px) 240px, 280px"
                className="h-auto w-full object-contain object-left"
              />
            </Link>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-foreground/[0.68]">
              Automação, dados e IA aplicada para pequenas empresas que querem
              operar com mais clareza.
            </p>
          </div>

          <nav
            aria-label="Rodapé"
            className="flex flex-wrap items-start justify-start gap-x-4 gap-y-2 sm:gap-x-5 lg:flex-nowrap lg:items-center lg:justify-end lg:gap-x-4 xl:gap-x-5 lg:shrink-0 lg:pb-px"
          >
            {footerLinks.map((item) => (
              <a key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-5 border-t border-white/[0.06] pt-4 md:mt-5 md:pt-4">
          <p className="text-[11px] sm:text-xs text-muted/68 tracking-wide">
            © {year} Almeida &amp; Nunes Tech. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
