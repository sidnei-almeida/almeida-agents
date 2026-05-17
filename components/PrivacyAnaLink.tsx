"use client";

import type { ReactNode } from "react";
import { PREDIAG_OPEN_PRIVACY_EVENT } from "@/lib/pre-diagnostico-storage";

const linkClass =
  "inline-flex items-center justify-center rounded-xl border border-accent/25 bg-accent/[0.08] px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:border-accent/40 hover:bg-accent/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type PrivacyAnaLinkProps = {
  className?: string;
  children?: ReactNode;
};

export function PrivacyAnaLink({
  className,
  children = "Falar com a Ana",
}: PrivacyAnaLinkProps) {
  return (
    <button
      type="button"
      className={className ? `${linkClass} ${className}` : linkClass}
      onClick={() => window.dispatchEvent(new Event(PREDIAG_OPEN_PRIVACY_EVENT))}
    >
      {children}
    </button>
  );
}
