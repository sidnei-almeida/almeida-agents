"use client";

import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from "framer-motion";
import {
  PAGE_ENTER_Y,
  pageEnterTransition,
  pageExitTransition,
  scrollAfterPageTransition,
  shouldUsePageTransition,
} from "@/lib/page-transition";

type PageTransitionProviderProps = {
  children: ReactNode;
};

export function PageTransitionProvider({
  children,
}: PageTransitionProviderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const controls = useAnimationControls();
  const pendingHref = useRef<string | null>(null);
  const isNavigating = useRef(false);
  const isFirstPath = useRef(true);

  const runEnter = useCallback(async () => {
    const href = pendingHref.current;
    pendingHref.current = null;

    controls.set({ opacity: 0, y: PAGE_ENTER_Y });
    await controls.start({
      opacity: 1,
      y: 0,
      transition: pageEnterTransition,
    });

    if (href) scrollAfterPageTransition(href, !!reduced);
    isNavigating.current = false;
  }, [controls, reduced]);

  const navigate = useCallback(
    async (href: string) => {
      if (isNavigating.current) return;

      if (reduced) {
        router.push(href);
        scrollAfterPageTransition(href, true);
        return;
      }

      isNavigating.current = true;
      pendingHref.current = href;

      try {
        const url = new URL(href, window.location.origin);
        if (!url.hash) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      } catch {
        /* ignore */
      }

      await controls.start({
        opacity: 0,
        y: 0,
        transition: pageExitTransition,
      });

      router.push(href);
    },
    [controls, reduced, router]
  );

  useEffect(() => {
    if (isFirstPath.current) {
      isFirstPath.current = false;
      if (!reduced) {
        controls.set({ opacity: 1, y: 0 });
      }
      return;
    }

    if (reduced) return;

    if (pendingHref.current || isNavigating.current) {
      void runEnter();
      return;
    }

    void (async () => {
      isNavigating.current = true;
      controls.set({ opacity: 0, y: PAGE_ENTER_Y });
      await controls.start({
        opacity: 1,
        y: 0,
        transition: pageEnterTransition,
      });
      isNavigating.current = false;
    })();
  }, [pathname, reduced, controls, runEnter]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      if (anchor.getAttribute("target") === "_blank") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!shouldUsePageTransition(href, pathname)) return;

      event.preventDefault();
      void navigate(href!);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate, pathname]);

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      className="min-h-svh bg-background"
      initial={false}
      animate={controls}
    >
      {children}
    </motion.div>
  );
}
