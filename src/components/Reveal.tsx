"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { useReveal, type RevealOptions } from "@/lib/useReveal";

interface RevealProps extends RevealOptions {
  children: ReactNode;
  /** Rendered element tag. Default "div". */
  as?: ElementType;
  className?: string;
}

/**
 * Thin wrapper around useReveal for declarative scroll reveals.
 * Content renders normally in markup, so it stays visible without JS.
 */
export default function Reveal({
  children,
  as = "div",
  className,
  ...options
}: RevealProps) {
  const ref = useReveal<HTMLElement>(options);
  return createElement(as, { ref, className }, children);
}
