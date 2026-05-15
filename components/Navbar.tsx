"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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
      <nav
        aria-label="Navegação principal"
        className="max-w-[76rem] mx-auto px-6 py-2.5 md:py-3 flex items-center justify-between gap-3"
      >
        <Link
          href="/"
          className="relative flex shrink-0 items-center min-w-0"
        >
          <Image
            src="/logo_horizontal.png"
            alt="Almeida & Nunes Tech"
            width={2172}
            height={226}
            priority
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 300px, 360px"
            className="h-auto w-[min(78vw,18rem)] sm:w-64 md:w-72 lg:w-80 xl:w-[22rem] object-contain object-left"
          />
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
            className="bg-accent text-surface text-sm font-bold px-4 py-1.5 rounded-[10px] hover:bg-accent-soft shadow-[0_1px_8px_rgba(201,162,76,0.16),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_1px_12px_rgba(201,162,76,0.24)] transition-all duration-200"
          >
            Diagnóstico gratuito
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
        <div className="md:hidden bg-surface border-b border-white/[0.08] px-6 pb-6 pt-4 flex flex-col">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex justify-center mb-5"
          >
            <Image
              src="/logomagro.png"
              alt="Almeida & Nunes Tech"
              width={1254}
              height={1254}
              className="h-12 w-12 object-contain opacity-95"
            />
          </Link>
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
            className="mt-4 bg-accent text-surface text-sm font-bold px-5 py-3.5 rounded-[12px] text-center hover:bg-accent-soft shadow-[0_2px_10px_rgba(201,162,76,0.18),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200"
          >
            Diagnóstico gratuito
          </a>
        </div>
      )}
    </header>
  );
}
