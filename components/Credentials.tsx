"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/** Logos: Google / Google Cloud (simple-icons, MPL-2.0). IBM + universidades: Wikimedia Commons. JHU: PNG no Commons. */
const credentials = [
  {
    slug: "ibm",
    label: "IBM",
    ext: "svg" as const,
    w: 200,
    h: 56,
    imgClass:
      "brightness-0 invert opacity-[0.92] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "google",
    label: "Google",
    ext: "svg" as const,
    w: 120,
    h: 24,
    imgClass:
      "brightness-0 invert opacity-[0.9] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "google-cloud",
    label: "Google Cloud",
    ext: "svg" as const,
    w: 140,
    h: 24,
    imgClass:
      "brightness-0 invert opacity-[0.9] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "university-of-michigan",
    label: "University of Michigan",
    ext: "svg" as const,
    w: 80,
    h: 80,
    imgClass:
      "grayscale contrast-[1.08] opacity-[0.94] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "university-of-pennsylvania",
    label: "University of Pennsylvania",
    ext: "svg" as const,
    w: 80,
    h: 80,
    imgClass:
      "grayscale contrast-[1.08] opacity-[0.94] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "johns-hopkins",
    label: "Johns Hopkins University",
    ext: "png" as const,
    w: 320,
    h: 80,
    imgClass:
      "brightness-0 invert opacity-[0.9] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "university-of-colorado-boulder",
    label: "University of Colorado Boulder",
    ext: "svg" as const,
    w: 80,
    h: 80,
    imgClass:
      "grayscale contrast-[1.08] opacity-[0.94] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
  {
    slug: "university-of-virginia",
    label: "University of Virginia",
    ext: "svg" as const,
    w: 80,
    h: 80,
    imgClass:
      "grayscale contrast-[1.08] opacity-[0.94] transition-[filter,opacity] duration-300 group-hover:opacity-100",
  },
] as const;

const badgeClass = `
  group flex min-h-[4.5rem] w-full cursor-default select-none
  rounded-xl border border-white/[0.09] bg-surface/55
  shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]
  transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out
  hover:-translate-y-0.5 hover:border-accent/22 hover:bg-surface/70
  hover:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.5),0_0_0_1px_rgba(201,162,76,0.07)]
`;

function CredentialBadge({ item }: { item: (typeof credentials)[number] }) {
  const src = `/logos/${item.slug}.${item.ext}`;
  const wideMark =
    item.slug === "ibm" ||
    item.slug === "google" ||
    item.slug === "google-cloud" ||
    item.slug === "johns-hopkins";

  const slotClass = wideMark
    ? "h-10 min-w-[2.75rem] w-[3.15rem] sm:min-w-[3.25rem] sm:w-[3.5rem]"
    : "h-10 w-10";

  const imgBoxClass = wideMark
    ? "max-h-[1.35rem] max-w-[3rem] sm:max-h-[1.45rem] sm:max-w-[3.15rem]"
    : "max-h-[1.65rem] max-w-[1.65rem] sm:max-h-[1.75rem] sm:max-w-[1.75rem]";

  return (
    <li className="min-w-0">
      <div className={badgeClass}>
        <div className="flex w-full items-center gap-3.5 sm:gap-4 px-4 py-3.5 sm:px-5 sm:py-4">
          <div
            className={`relative flex shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-black/40 ${slotClass}`}
            aria-hidden
          >
            <Image
              src={src}
              alt=""
              width={item.w}
              height={item.h}
              unoptimized
              className={`${imgBoxClass} object-contain object-center ${item.imgClass}`}
            />
          </div>
          <p className="min-w-0 flex-1 text-left text-[0.8125rem] sm:text-sm font-medium text-foreground/92 leading-snug tracking-tight">
            {item.label}
          </p>
        </div>
      </div>
    </li>
  );
}

export function Credentials() {
  return (
    <section
      className="relative border-t border-white/[0.06] bg-background py-14 md:py-18"
      aria-labelledby="credentials-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/12 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-32px" }}
          transition={{ duration: 0.45 }}
        >
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-11">
            <h2
              id="credentials-heading"
              className="text-xl sm:text-2xl md:text-[1.65rem] font-bold text-foreground leading-snug tracking-tight"
            >
              Formação e certificações em dados, IA, cloud e negócios
            </h2>
            <p className="mt-3 text-muted text-sm sm:text-[0.9375rem] leading-relaxed">
              Base técnica construída em programas de instituições reconhecidas
              internacionalmente.
            </p>
          </div>

          <ul
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 md:grid-cols-3 md:gap-3.5 lg:gap-4 xl:grid-cols-4"
            aria-label="Programas de formação e certificação nas instituições listadas"
          >
            {credentials.map((item) => (
              <CredentialBadge key={item.slug} item={item} />
            ))}
          </ul>

          <p className="mx-auto mt-9 max-w-2xl text-center text-[10px] sm:text-[11px] leading-relaxed text-muted/70 tracking-wide md:mt-10">
            Credenciais individuais obtidas em programas de formação e
            certificação. As instituições citadas não representam parceria ou
            endosso oficial.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
