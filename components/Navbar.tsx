"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#solucoes", label: "Soluções" },
  { href: "#exemplos", label: "Exemplos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-white/[0.08]"
          : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-foreground font-semibold text-lg tracking-tight"
        >
          Almeida <span className="text-accent">&</span> Agents
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted hover:text-foreground text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="bg-accent text-surface text-sm font-semibold px-4 py-2 rounded-[10px] hover:bg-accent-soft shadow-[0_1px_8px_rgba(201,162,76,0.16),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_1px_12px_rgba(201,162,76,0.24)] transition-all duration-200"
          >
            Avaliar automação
          </a>
        </div>

        <button
          className="md:hidden -mr-2 p-2 text-muted hover:text-foreground transition-colors rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-surface border-b border-white/[0.08] px-6 pb-6 pt-2 flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-muted hover:text-foreground text-base py-3.5 border-b border-white/[0.06] transition-colors last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-4 bg-accent text-surface text-sm font-semibold px-5 py-3.5 rounded-[12px] text-center hover:bg-accent-soft shadow-[0_2px_10px_rgba(201,162,76,0.18),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200"
          >
            Avaliar automação
          </a>
        </div>
      )}
    </header>
  );
}
