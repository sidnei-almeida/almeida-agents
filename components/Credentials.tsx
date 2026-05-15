"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { landingSectionContainerClass } from "@/components/landing/LandingSection";
import { useMotionPrefs } from "@/lib/motion";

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
  group flex h-full min-h-[5.25rem] w-full cursor-default select-none
  rounded-xl border border-white/[0.10] bg-surface/65
  shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
  transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out
  hover:-translate-y-0.5 hover:border-accent/18 hover:bg-surface/78
  hover:shadow-[0_8px_22px_-10px_rgba(0,0,0,0.42),0_0_0_1px_rgba(201,162,76,0.05)]
  sm:min-h-[5.5rem]
`;

function CredentialBadge({ item }: { item: (typeof credentials)[number] }) {
  const src = `/logos/${item.slug}.${item.ext}`;
  const wideMark =
    item.slug === "ibm" ||
    item.slug === "google" ||
    item.slug === "google-cloud" ||
    item.slug === "johns-hopkins";

  const slotClass = wideMark
    ? "h-12 w-[3.75rem] sm:w-[4rem]"
    : "h-12 w-12";

  const imgBoxClass = wideMark
    ? "max-h-[1.25rem] w-full max-w-[3.35rem] sm:max-h-[1.35rem] sm:max-w-[3.5rem]"
    : "max-h-[1.75rem] max-w-[1.75rem] sm:max-h-[1.85rem] sm:max-w-[1.85rem]";

  return (
    <div className={badgeClass}>
      <div className="flex h-full w-full items-center gap-4 px-4 py-4 sm:gap-[1.125rem] sm:px-5 sm:py-[1.1875rem]">
        <div
          className={`relative flex shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-black/45 ${slotClass}`}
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
        <p className="min-w-0 flex-1 text-left text-sm font-medium leading-[1.35] tracking-tight text-pretty text-foreground/[0.92] [overflow-wrap:anywhere] sm:text-[0.9375rem]">
          {item.label}
        </p>
      </div>
    </div>
  );
}

export function Credentials() {
  const m = useMotionPrefs();

  return (
    <section
      className="relative border-t border-white/[0.06] bg-background py-20 md:py-26"
      aria-labelledby="credentials-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_40%,rgba(201,162,76,0.022)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/12 to-transparent" />

      <div className={landingSectionContainerClass}>
        <motion.div
          {...m.section}
          viewport={{ ...m.viewport, margin: "-32px" }}
          className="relative z-10"
        >
          <header className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
            <h2
              id="credentials-heading"
              className="text-balance text-2xl font-bold leading-[1.25] tracking-tight text-foreground sm:text-[1.7rem] md:text-[1.875rem]"
            >
              Formação e certificações em dados, IA, cloud e negócios
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-relaxed text-pretty text-foreground/[0.68] sm:mt-5 sm:text-[0.9375rem]">
              Base técnica construída em programas de instituições reconhecidas
              internacionalmente.
            </p>
          </header>

          <ul
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
            aria-label="Programas de formação e certificação nas instituições listadas"
          >
            {credentials.map((item, i) => (
              <motion.li
                key={item.slug}
                {...m.card(i)}
                viewport={m.viewport}
                className="h-full min-w-0 list-none"
              >
                <CredentialBadge item={item} />
              </motion.li>
            ))}
          </ul>

          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed tracking-wide text-pretty text-foreground/[0.56] sm:mt-12 sm:text-[0.8125rem]">
            Credenciais individuais obtidas em programas de formação e
            certificação. As instituições citadas não representam parceria ou
            endosso oficial.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
