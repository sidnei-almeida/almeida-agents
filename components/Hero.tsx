"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import type { LandingHeroContent } from "@/lib/landing/types";

/* ─── Rede neural animada em canvas ──────────────────────────────────────── */
/*
   Nós (neurônios) flutuam suavemente. Conexões aparecem entre nós próximos.
   De tempos em tempos, um nó "dispara" e envia pulsos de sinal pelas
   sinapses. Quando um pulso chega ao destino, ativa o nó (glow) e tem chance
   de propagar para outro vizinho — efeito de cadeia neural.
*/
function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type Node = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      activation: number; // 0..1, decai com o tempo
      twinkle: number;
      twinkleSpeed: number;
      neighbors: number[];
    };

    type Pulse = {
      from: number;
      to: number;
      progress: number; // 0..1
      speed: number;
    };

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let rafId = 0;
    let lastT = 0;
    let neighborTick = 0;

    const linkDistFor = (w: number) =>
      Math.min(170, Math.max(115, w / 10.5));

    const buildNeighbors = () => {
      const lim = linkDistFor(width);
      const lim2 = lim * lim;
      for (let i = 0; i < nodes.length; i++) {
        const ngh: number[] = [];
        for (let j = 0; j < nodes.length; j++) {
          if (i === j) continue;
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          if (dx * dx + dy * dy < lim2) ngh.push(j);
        }
        nodes[i].neighbors = ngh;
      }
    };

    const spawnPulse = (from: number, to: number) => {
      if (pulses.length > 30) return;
      pulses.push({
        from,
        to,
        progress: 0,
        speed: 0.012 + Math.random() * 0.008,
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      const area = width * height;
      const target = Math.min(64, Math.max(26, Math.floor(area / 28000)));

      nodes = Array.from({ length: target }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.13,
        vy: (Math.random() - 0.5) * 0.13,
        r: Math.random() * 1.1 + 0.7,
        alpha: Math.random() * 0.32 + 0.42,
        activation: 0,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.01 + 0.004,
        neighbors: [],
      }));
      pulses = [];
      buildNeighbors();
    };

    const tick = (t: number) => {
      const dt = lastT ? Math.min(50, t - lastT) : 16;
      lastT = t;
      const step = reducedMotion ? 0 : dt / 16;

      ctx.clearRect(0, 0, width, height);

      // Recalcular vizinhos periodicamente — os nós derivam
      neighborTick += step;
      if (neighborTick > 30) {
        buildNeighbors();
        neighborTick = 0;
      }

      // Disparo espontâneo de um nó (chance baixa por frame)
      if (!reducedMotion && Math.random() < 0.022 && nodes.length) {
        const idx = Math.floor(Math.random() * nodes.length);
        nodes[idx].activation = Math.min(1, nodes[idx].activation + 0.9);
        const ngh = nodes[idx].neighbors;
        const fanOut = Math.min(2, ngh.length);
        for (let k = 0; k < fanOut; k++) {
          const target = ngh[Math.floor(Math.random() * ngh.length)];
          spawnPulse(idx, target);
        }
      }

      // Atualizar nós (drift + decay)
      for (const p of nodes) {
        if (step > 0) {
          p.x += p.vx * step;
          p.y += p.vy * step;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
          p.twinkle += p.twinkleSpeed * step;
          p.activation *= Math.pow(0.94, step);
          if (p.activation < 0.01) p.activation = 0;
        }
      }

      // Desenhar conexões (sinapses)
      const lim = linkDistFor(width);
      ctx.lineWidth = 0.6;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let k = 0; k < a.neighbors.length; k++) {
          const j = a.neighbors[k];
          if (j <= i) continue; // evita desenhar duas vezes
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d >= lim) continue;
          const base = (1 - d / lim) * 0.125;
          const boost = Math.max(a.activation, b.activation) * 0.32;
          ctx.strokeStyle = `rgba(201,162,76,${base + boost})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Atualizar e desenhar pulsos
      const survivors: Pulse[] = [];
      for (const pulse of pulses) {
        if (step > 0) pulse.progress += pulse.speed * step;
        const fromN = nodes[pulse.from];
        const toN = nodes[pulse.to];
        if (!fromN || !toN) continue;

        if (pulse.progress >= 1) {
          // Chegou no destino — ativa o nó, com chance de propagar
          toN.activation = Math.min(1, toN.activation + 0.85);
          if (!reducedMotion && Math.random() < 0.35 && toN.neighbors.length) {
            let next = toN.neighbors[Math.floor(Math.random() * toN.neighbors.length)];
            if (next === pulse.from && toN.neighbors.length > 1) {
              next = toN.neighbors[(toN.neighbors.indexOf(next) + 1) % toN.neighbors.length];
            }
            if (next !== pulse.from) spawnPulse(pulse.to, next);
          }
          continue;
        }
        survivors.push(pulse);

        const px = fromN.x + (toN.x - fromN.x) * pulse.progress;
        const py = fromN.y + (toN.y - fromN.y) * pulse.progress;

        // Trilha curta atrás do pulso
        const trailLen = 0.18;
        const tStart = Math.max(0, pulse.progress - trailLen);
        const sx = fromN.x + (toN.x - fromN.x) * tStart;
        const sy = fromN.y + (toN.y - fromN.y) * tStart;
        const trailGrad = ctx.createLinearGradient(sx, sy, px, py);
        trailGrad.addColorStop(0, "rgba(240,206,120,0)");
        trailGrad.addColorStop(1, "rgba(240,206,120,0.55)");
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(px, py);
        ctx.stroke();

        // Halo do pulso
        const halo = ctx.createRadialGradient(px, py, 0, px, py, 9);
        halo.addColorStop(0, "rgba(240,206,120,0.85)");
        halo.addColorStop(1, "rgba(240,206,120,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();

        // Núcleo brilhante
        ctx.fillStyle = "rgba(255,237,170,1)";
        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      pulses = survivors;

      // Desenhar nós
      for (const p of nodes) {
        const tw = 0.6 + Math.sin(p.twinkle) * 0.4;
        const a = Math.min(1, p.alpha * tw + p.activation * 0.6);
        const r = p.r + p.activation * 1.6;

        const halo = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, r * 5 + p.activation * 8
        );
        halo.addColorStop(0, `rgba(201,162,76,${a * 0.5})`);
        halo.addColorStop(1, "rgba(201,162,76,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 5 + p.activation * 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle =
          p.activation > 0.15
            ? `rgba(255,237,170,${a})`
            : `rgba(240,206,120,${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    resize();
    rafId = requestAnimationFrame(tick);

    const onResize = () => resize();
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ─── Camada lateral: “chrome” abstrato (sem texto/números) ─────────────── */
function HeroAmbientChrome() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {/* Esquerda */}
      <div
        className="absolute -left-2 top-[8%] h-[78%] w-[min(46vw,360px)] opacity-[0.14] sm:opacity-[0.17] lg:opacity-[0.2]"
        style={{
          maskImage:
            "linear-gradient(100deg, black 0%, rgba(0,0,0,0.55) 45%, transparent 88%)",
          WebkitMaskImage:
            "linear-gradient(100deg, black 0%, rgba(0,0,0,0.55) 45%, transparent 88%)",
        }}
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 240 520"
          preserveAspectRatio="xMinYMid meet"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-chrome-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(201,162,76,0.35)" />
              <stop offset="100%" stopColor="rgba(201,162,76,0.06)" />
            </linearGradient>
          </defs>
          <rect
            x="18"
            y="36"
            width="132"
            height="86"
            rx="10"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
            fill="rgba(255,255,255,0.02)"
          />
          <line
            x1="34"
            y1="58"
            x2="134"
            y2="58"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <rect
            x="34"
            y="68"
            width="72"
            height="6"
            rx="3"
            fill="rgba(255,255,255,0.05)"
          />
          <rect
            x="34"
            y="80"
            width="48"
            height="6"
            rx="3"
            fill="rgba(255,255,255,0.035)"
          />
          <circle cx="46" cy="118" r="4" fill="url(#hero-chrome-a)" opacity="0.5" />
          <circle cx="100" cy="142" r="3.5" fill="rgba(201,162,76,0.25)" />
          <circle cx="154" cy="128" r="3" fill="rgba(255,255,255,0.08)" />
          <path
            d="M46 118 L100 142 L154 128"
            stroke="rgba(201,162,76,0.18)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="22"
            y="168"
            width="118"
            height="72"
            rx="8"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
            fill="rgba(255,255,255,0.015)"
          />
          <path
            d="M38 218 L58 198 L78 208 L98 188 L118 202"
            stroke="rgba(201,162,76,0.22)"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M38 228 L118 228"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <rect x="40" y="268" width="10" height="36" rx="2" fill="rgba(201,162,76,0.12)" />
          <rect x="58" y="252" width="10" height="52" rx="2" fill="rgba(201,162,76,0.08)" />
          <rect x="76" y="260" width="10" height="44" rx="2" fill="rgba(201,162,76,0.1)" />
          <rect x="94" y="244" width="10" height="60" rx="2" fill="rgba(201,162,76,0.14)" />
          <rect x="112" y="272" width="10" height="32" rx="2" fill="rgba(201,162,76,0.07)" />
        </svg>
      </div>

      {/* Direita */}
      <div
        className="absolute -right-2 top-[10%] h-[76%] w-[min(46vw,360px)] opacity-[0.14] sm:opacity-[0.17] lg:opacity-[0.2]"
        style={{
          maskImage:
            "linear-gradient(260deg, black 0%, rgba(0,0,0,0.55) 45%, transparent 88%)",
          WebkitMaskImage:
            "linear-gradient(260deg, black 0%, rgba(0,0,0,0.55) 45%, transparent 88%)",
        }}
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 240 520"
          preserveAspectRatio="xMaxYMid meet"
          fill="none"
        >
          <rect
            x="90"
            y="44"
            width="128"
            height="52"
            rx="8"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            fill="rgba(255,255,255,0.02)"
          />
          <rect
            x="106"
            y="60"
            width="36"
            height="8"
            rx="4"
            fill="rgba(201,162,76,0.12)"
          />
          <rect
            x="150"
            y="62"
            width="52"
            height="6"
            rx="3"
            fill="rgba(255,255,255,0.04)"
          />
          <line
            x1="98"
            y1="118"
            x2="210"
            y2="118"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <rect
            x="98"
            y="128"
            width="56"
            height="40"
            rx="6"
            stroke="rgba(255,255,255,0.06)"
            fill="rgba(255,255,255,0.02)"
          />
          <rect
            x="164"
            y="128"
            width="46"
            height="40"
            rx="6"
            stroke="rgba(255,255,255,0.05)"
            fill="rgba(255,255,255,0.015)"
          />
          <path
            d="M108 188 H198 M108 204 H188 M108 220 H202"
            stroke="rgba(201,162,76,0.15)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="124" cy="256" r="5" stroke="rgba(201,162,76,0.28)" strokeWidth="1" fill="none" />
          <circle cx="168" cy="248" r="4" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
          <circle cx="196" cy="272" r="3.5" stroke="rgba(201,162,76,0.2)" strokeWidth="1" fill="none" />
          <path
            d="M124 256 L168 248 M168 248 L196 272"
            stroke="rgba(201,162,76,0.16)"
            strokeWidth="1"
          />
          <rect
            x="88"
            y="300"
            width="136"
            height="88"
            rx="10"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
            fill="rgba(255,255,255,0.018)"
          />
          <rect x="104" y="322" width="72" height="4" rx="2" fill="rgba(255,255,255,0.05)" />
          <rect x="104" y="334" width="52" height="4" rx="2" fill="rgba(255,255,255,0.035)" />
          <rect x="104" y="354" width="100" height="22" rx="4" fill="rgba(201,162,76,0.06)" />
        </svg>
      </div>
    </div>
  );
}

/* ─── Fundo reutilizável (home + páginas internas) ───────────────────────── */
function HeroBackground() {
  return (
    <motion.div className="absolute inset-0 z-0" aria-hidden>
        {/* Brain wave: glow central pulsando lentamente */}
        <div
          className="hero-breath absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 45%, rgba(201,162,76,0.10) 0%, transparent 65%)",
          }}
        />

        {/* Rede neural */}
        <NeuralNetwork />

        <HeroAmbientChrome />

        {/* Proteção do centro — leitura do texto */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 48% 58% at 50% 48%, rgba(9,10,10,0.52) 0%, transparent 72%)",
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 110% 100% at 50% 50%, transparent 55%, rgba(9,10,10,0.85) 100%)",
          }}
        />

        {/* Fade final para próxima seção */}
        <motion.div className="absolute bottom-0 left-0 right-0 h-[35%] bg-gradient-to-b from-transparent to-background" />
    </motion.div>
  );
}

type HeroShellProps = {
  compact?: boolean;
  children: ReactNode;
  showScrollIndicator?: boolean;
};

export function HeroShell({
  compact = false,
  children,
  showScrollIndicator = true,
}: HeroShellProps) {
  return (
    <section
      className={`relative flex flex-col overflow-hidden bg-background ${
        compact ? "min-h-[70vh]" : "min-h-svh min-h-screen"
      }`}
    >
      <HeroBackground />
      {children}
      {showScrollIndicator && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none z-[12]"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/8 to-transparent" />
        </motion.div>
      )}
    </section>
  );
}

function HeroAccentWord({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10 text-accent">{children}</span>
      <span
        aria-hidden="true"
        className="hero-glow-word absolute left-0 right-0 -bottom-2 h-3 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 50%, rgba(201,162,76,0.5) 0%, transparent 75%)",
          filter: "blur(6px)",
        }}
      />
    </span>
  );
}

function heroTitleWithHighlight(title: string, highlight: string) {
  const index = title.indexOf(highlight);
  if (index === -1) {
    return title;
  }

  return (
    <>
      {title.slice(0, index)}
      <HeroAccentWord>{highlight}</HeroAccentWord>
      {title.slice(index + highlight.length)}
    </>
  );
}

function renderHeroTitle(hero?: LandingHeroContent) {
  if (hero?.titleHighlight) {
    return heroTitleWithHighlight(hero.title, hero.titleHighlight);
  }

  return (
    <>
      Automatize tarefas manuais e tenha mais{" "}
      <HeroAccentWord>controle</HeroAccentWord> sobre sua operação.
    </>
  );
}

export function Hero() {
  const hero = useLandingContent()?.hero;

  return (
    <HeroShell>
      {/* Conteúdo principal */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center w-full min-h-0 px-6 py-24 sm:py-28">
        <div className="max-w-2xl mx-auto w-full text-center lg:-translate-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="type-eyebrow inline-flex items-center gap-2 bg-surface/80 border border-white/[0.08] text-muted text-xs px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent hero-pulse" />
          {hero?.badge ?? "Automação e IA sob medida para pequenas empresas"}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[2rem] sm:text-5xl lg:text-[3.14rem] font-extrabold text-foreground leading-[1.1] sm:leading-[1.11] lg:leading-[1.12] tracking-[-0.03em] sm:tracking-[-0.035em] mb-7 sm:mb-8 drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)]"
        >
          {renderHeroTitle(hero)}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl mx-auto text-base sm:text-lg text-foreground/85 leading-relaxed mb-10 sm:mb-12 drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)]"
        >
          {hero?.subtitle ??
            "Criamos automações, agentes de IA e dashboards para pequenas empresas que querem reduzir retrabalho, organizar informações e simplificar processos repetitivos."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-7"
        >
          <a
            href={hero?.primaryCta.href ?? "#contato"}
            className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-accent text-surface font-bold px-7 py-3 rounded-[12px] hover:bg-accent-soft shadow-[0_4px_22px_rgba(201,162,76,0.38),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_4px_30px_rgba(201,162,76,0.52)] transition-all duration-200 text-base"
          >
            {hero?.primaryCta.label ?? "Avaliar meu processo gratuitamente"}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </a>
          <a
            href={hero?.secondaryCta.href ?? "#exemplos"}
            className="group/link flex items-center gap-2 rounded-lg px-2 py-1.5 -mx-2 text-foreground/90 hover:text-foreground hover:bg-white/[0.05] transition-all duration-200 text-base"
          >
            {hero?.secondaryCta.label ?? "Ver exemplos práticos"}
            <ChevronDown
              size={18}
              className="text-foreground/75 transition-transform duration-200 group-hover/link:translate-y-0.5 group-hover/link:text-foreground/95"
            />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-muted/85 text-sm"
        >
          {hero?.microcopy ?? "Diagnóstico inicial sem compromisso."}
        </motion.p>
        </div>
      </div>

    </HeroShell>
  );
}
