import { MOTION_EASE, MOTION_OFFSET } from "@/lib/motion";

/** Fade-out antes da troca de rota (150–220ms) */
export const PAGE_EXIT_DURATION = 0.2;

/** Fade-in da nova página (250–400ms) */
export const PAGE_ENTER_DURATION = 0.32;

export const PAGE_ENTER_Y = MOTION_OFFSET.md;

export const PAGE_TRANSITION_EASE = MOTION_EASE;

export const pageExitTransition = {
  duration: PAGE_EXIT_DURATION,
  ease: PAGE_TRANSITION_EASE,
} as const;

export const pageEnterTransition = {
  duration: PAGE_ENTER_DURATION,
  ease: PAGE_TRANSITION_EASE,
} as const;

/**
 * Navegação entre rotas internas (não âncora na mesma página, não links externos).
 */
export function shouldUsePageTransition(
  href: string | null,
  pathname: string,
  origin?: string
): boolean {
  if (!href) return false;

  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  if (/^(mailto:|tel:|javascript:)/i.test(trimmed)) return false;

  const base =
    origin ?? (typeof window !== "undefined" ? window.location.origin : "");

  if (!base) return false;

  let url: URL;
  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      url = new URL(trimmed);
      if (url.origin !== base) return false;
    } else {
      url = new URL(trimmed, base);
    }
  } catch {
    return false;
  }

  const targetPath =
    url.pathname.endsWith("/") && url.pathname.length > 1
      ? url.pathname.slice(0, -1)
      : url.pathname;
  const currentPath =
    pathname.endsWith("/") && pathname.length > 1
      ? pathname.slice(0, -1)
      : pathname;

  return targetPath !== currentPath;
}

export function scrollAfterPageTransition(
  href: string,
  prefersReducedMotion: boolean
) {
  if (typeof window === "undefined") return;

  try {
    const url = new URL(href, window.location.origin);
    if (!url.hash) return;

    const behavior = prefersReducedMotion ? "auto" : "smooth";
    const scroll = () => {
      document.querySelector(url.hash)?.scrollIntoView({ behavior });
    };

    requestAnimationFrame(() => requestAnimationFrame(scroll));
  } catch {
    /* ignore */
  }
}
