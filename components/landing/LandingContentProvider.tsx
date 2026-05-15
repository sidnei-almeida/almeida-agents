"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { LandingContent } from "@/lib/landing/types";

const LandingContentContext = createContext<LandingContent | null>(null);

export function LandingContentProvider({
  content,
  children,
}: {
  content: LandingContent;
  children: ReactNode;
}) {
  return (
    <LandingContentContext.Provider value={content}>
      {children}
    </LandingContentContext.Provider>
  );
}

export function useLandingContent(): LandingContent | null {
  return useContext(LandingContentContext);
}
