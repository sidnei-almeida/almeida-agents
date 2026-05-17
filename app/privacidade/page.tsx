import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyAnaLink } from "@/components/PrivacyAnaLink";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a Almeida & Nunes Tech trata dados pessoais enviados por este site, em linha com a LGPD.",
  alternates: {
    canonical: "/privacidade",
  },
};

const p =
  "text-[0.9375rem] md:text-base leading-relaxed text-muted/90 [&_strong]:text-foreground/90 [&_strong]:font-medium";

const h2 =
  "text-lg md:text-xl font-semibold text-foreground tracking-tight scroll-mt-28";

const ul = "list-disc pl-5 space-y-2.5 marker:text-accent/50";

const linkClass = "text-accent underline-offset-[3px] hover:text-accent-soft hover:underline transition-colors";

export default function PrivacidadePage() {
  return (
    <>
      <Navbar />
      <main className="relative min-h-screen bg-background pt-24 pb-16 md:pt-28 md:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% -10%, rgba(201,162,76,0.07) 0%, transparent 55%)",
          }}
        />

        <article className="relative z-10 max-w-2xl mx-auto px-6 md:max-w-[42rem]">
          <header className="mb-10 md:mb-12">
            <p className="type-eyebrow text-accent text-[11px] sm:text-xs mb-4">
              Transparência
            </p>
            <h1 className="text-3xl sm:text-[2rem] md:text-4xl font-bold text-foreground tracking-[-0.03em] leading-[1.12] mb-5">
              Política de Privacidade
            </h1>
            <p className={`${p} text-base md:text-lg text-muted/85`}>
              Esta política explica como coletamos, usamos e protegemos as
              informações enviadas por meio deste site.
            </p>
          </header>

          <aside
            className="mb-10 md:mb-12 rounded-xl border border-white/[0.07] bg-surface/50 px-4 py-3.5 md:px-5 md:py-4 text-sm leading-relaxed text-muted/80"
            role="note"
          >
            <strong className="text-foreground/85 font-medium">
              Nota informativa.
            </strong>{" "}
            Este texto tem caráter informativo e pode ser revisado à medida que
            os serviços, integrações ou requisitos legais evoluírem.
          </aside>

          <div className="space-y-10 md:space-y-11">
            <section className="space-y-4">
              <h2 className={h2} id="introducao">
                1. Introdução
              </h2>
              <p className={p}>
                A <strong>Almeida &amp; Nunes Tech</strong> respeita a
                privacidade de quem visita este site. Tratamos dados pessoais
                apenas para finalidades relacionadas ao atendimento, ao
                diagnóstico de necessidades e à comunicação decorrente do seu
                contato — em conformidade com a Lei Geral de Proteção de Dados
                (Lei nº 13.709/2018 — LGPD), sempre de forma proporcional e
                transparente.
              </p>
              <p className={p}>
                Ao utilizar este site, enviar informações pelo formulário de
                contato, conversar com a <strong>Ana</strong> (assistente
                virtual) ou participar de um pré-diagnóstico, você declara
                ciência desta política e do tratamento dos dados aqui descrito.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="dados">
                2. Dados que podemos coletar
              </h2>
              <p className={p}>
                Depende do que você nos enviar voluntariamente ou do que for
                gerado pelo uso técnico do site. Podem incluir:
              </p>
              <ul className={`${ul} ${p}`}>
                <li>nome;</li>
                <li>e-mail;</li>
                <li>telefone ou WhatsApp, se informado;</li>
                <li>nome da empresa;</li>
                <li>
                  descrição do processo manual, necessidade ou contexto enviado
                  no formulário;
                </li>
                <li>
                  informações técnicas básicas de navegação ou dispositivo, caso
                  existam cookies, registros de segurança ou ferramentas de
                  análise (hoje ou no futuro).
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="uso">
                3. Como usamos os dados
              </h2>
              <p className={p}>Em geral, utilizamos os dados para:</p>
              <ul className={`${ul} ${p}`}>
                <li>responder às suas solicitações;</li>
                <li>
                  avaliar processos que possam ser automatizados ou apoiados por
                  dados e IA;
                </li>
                <li>entrar em contato sobre o diagnóstico ou próximos passos;</li>
                <li>entender necessidades comerciais e de projeto;</li>
                <li>aperfeiçoar a comunicação e a experiência neste site.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="terceiros">
                4. Formulários e serviços de terceiros
              </h2>
              <p className={p}>
                Utilizamos ferramentas de terceiros para processar formulários e
                encaminhar mensagens — por exemplo, o{" "}
                <strong>Formspree</strong>, que recebe o envio e encaminha ao
                destino configurado pela equipe.
              </p>
              <p className={p}>
                Esses serviços tratam os dados necessários à operação deles e
                podem aplicar políticas próprias. Recomendamos consultar a
                documentação e a política de privacidade do prestador escolhido
                para o seu projeto.
              </p>
              <p className={p}>
                <a
                  href="https://formspree.io/legal/privacy-policy/"
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Política de privacidade do Formspree (site oficial)
                </a>
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="compartilhamento">
                5. Compartilhamento de dados
              </h2>
              <p className={p}>
                <strong>Não vendemos</strong> dados pessoais.
              </p>
              <p className={p}>
                Podemos compartilhar informações apenas com prestadores
                necessários para operar o site, receber formulários, prestar
                atendimento, hospedar infraestrutura ou cumprir obrigações legais
                e regulatórias, sempre no limite do que for adequado à
                finalidade.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="seguranca">
                6. Armazenamento e segurança
              </h2>
              <p className={p}>
                Adotamos medidas razoáveis para proteger as informações contra
                acessos não autorizados, perda ou uso indevido. Ainda assim,
                nenhum sistema é totalmente isento de risco; o uso da internet
                envolve incertezas inerentes à própria rede.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="direitos">
                7. Direitos do titular (LGPD)
              </h2>
              <p className={p}>
                Nos termos da LGPD, você pode, conforme aplicável ao caso:
              </p>
              <ul className={`${ul} ${p}`}>
                <li>confirmar se tratamos seus dados pessoais;</li>
                <li>solicitar acesso aos dados;</li>
                <li>solicitar correção de dados incompletos ou desatualizados;</li>
                <li>
                  solicitar exclusão ou anonimização, quando cabível e observadas
                  exceções legais;
                </li>
                <li>
                  obter informações sobre o uso e o compartilhamento de dados;
                </li>
                <li>
                  revogar consentimento, quando o tratamento tiver se baseado nele
                  e não houver outra base legal.
                </li>
              </ul>
              <p className={p}>
                Para exercer direitos, utilize o canal indicado na seção{" "}
                <a href="#contato-privacidade" className={linkClass}>
                  Contato sobre privacidade
                </a>{" "}
                abaixo.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="cookies">
                8. Cookies e tecnologias semelhantes
              </h2>
              <p className={p}>
                Atualmente, este site pode operar sem cookies próprios de
                rastreamento ou publicidade. Caso ferramentas de análise,
                marketing ou recursos semelhantes sejam implementados no futuro,
                esta política poderá ser atualizada para refletir o novo cenário.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="links">
                9. Links externos
              </h2>
              <p className={p}>
                O site pode conter links para sites, redes ou plataformas de
                terceiros. Não somos responsáveis pelas práticas de privacidade ou
                pelo conteúdo desses destinos; recomendamos ler as políticas de
                cada um antes de enviar dados.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className={h2} id="alteracoes">
                10. Alterações nesta política
              </h2>
              <p className={p}>
                Esta política pode ser atualizada periodicamente para refletir
                mudanças no site, nos serviços, nas integrações ou em requisitos
                legais. A data da última revisão será indicada ao final do
                documento.
              </p>
            </section>

            <section className="space-y-4" id="contato-privacidade">
              <h2 className={h2}>11. Contato sobre privacidade</h2>
              <p className={p}>
                Para dúvidas, solicitações ou reclamações relacionadas ao
                tratamento de dados pessoais, utilize a{" "}
                <strong>Ana</strong>, assistente virtual disponível neste site.
                Ela coletará as informações necessárias e encaminhará a
                solicitação para análise da equipe Almeida &amp; Nunes.
              </p>
              <p className={p}>
                Ao enviar uma solicitação pela Ana, informe seu nome, meio de
                contato e uma breve descrição do pedido para que possamos
                analisar e retornar adequadamente.
              </p>
              <PrivacyAnaLink />
            </section>

            <section className="space-y-4 pt-2 border-t border-white/[0.06]">
              <h2 className={h2}>12. Última atualização</h2>
              <p className={`${p} text-muted/80`}>
                Última atualização: maio de 2026.
              </p>
            </section>
          </div>

          <p className={`mt-12 md:mt-14 pt-8 border-t border-white/[0.06] ${p} text-sm text-muted/75`}>
            <Link href="/" className={linkClass}>
              Voltar ao início
            </Link>
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
