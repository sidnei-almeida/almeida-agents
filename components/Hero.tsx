"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const stack = ["Python", "IA aplicada", "Dashboards", "Integrações", "Automação"];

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
          const base = (1 - d / lim) * 0.11;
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

/* ─── Hero ───────────────────────────────────────────────────────────────── */
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background ─ camadas atmosféricas */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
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

        {/* Proteção do centro — leitura do texto */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 48% 58% at 50% 48%, rgba(9,10,10,0.55) 0%, transparent 70%)",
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
        <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-gradient-to-b from-transparent to-background" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-surface/80 border border-white/[0.08] text-muted text-xs font-medium px-4 py-2 rounded-full mb-6 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent hero-pulse" />
          Automação e IA sob medida para pequenas empresas
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[2rem] sm:text-5xl lg:text-[3.2rem] font-bold text-foreground leading-[1.12] tracking-tight mb-5 drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)]"
        >
          Automatize tarefas manuais
          <br className="hidden sm:block" />
          e tenha mais{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-accent">controle</span>
            <span
              aria-hidden="true"
              className="hero-glow-word absolute left-0 right-0 -bottom-2 h-3 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse 70% 100% at 50% 50%, rgba(201,162,76,0.5) 0%, transparent 75%)",
                filter: "blur(6px)",
              }}
            />
          </span>{" "}
          sobre sua operação.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl mx-auto text-base sm:text-lg text-foreground/85 leading-relaxed mb-8 drop-shadow-[0_1px_12px_rgba(0,0,0,0.45)]"
        >
          Criamos automações, agentes de IA e dashboards sob medida para
          reduzir retrabalho, organizar informações e transformar processos
          repetitivos em fluxos simples de acompanhar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-5"
        >
          <a
            href="#contato"
            className="group flex items-center justify-center gap-2 w-full sm:w-auto bg-accent text-surface font-semibold px-7 py-3 rounded-[12px] hover:bg-accent-soft shadow-[0_4px_22px_rgba(201,162,76,0.38),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_4px_30px_rgba(201,162,76,0.52)] transition-all duration-200 text-base"
          >
            Avaliar minha automação
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </a>
          <a
            href="#exemplos"
            className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors text-base"
          >
            Ver exemplos práticos
            <ChevronDown size={18} />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-muted/65 text-sm mb-10"
        >
          Diagnóstico inicial sem compromisso. Você descreve o processo —&nbsp;nós avaliamos se vale automatizar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap justify-center gap-2"
        >
          {stack.map((item) => (
            <span
              key={item}
              className="px-3 py-1 rounded-full border border-white/[0.10] bg-background/50 text-muted/75 text-xs backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none z-[2]"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/8 to-transparent" />
      </motion.div>
    </section>
  );
}
