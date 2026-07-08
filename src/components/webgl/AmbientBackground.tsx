"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AmbientScene = dynamic(() => import("./AmbientScene"), { ssr: false });

/**
 * Static light gradient fallback. Also the SSR/initial paint and the
 * permanent state under reduced motion or low-power devices — so there is
 * always a calm, airy backdrop even without WebGL.
 */
function GradientFallback({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        background:
          "radial-gradient(60% 55% at 28% 30%, var(--sage-soft) 0%, rgba(216,229,221,0) 60%)," +
          "radial-gradient(55% 50% at 80% 75%, var(--cloud) 0%, rgba(243,241,236,0) 65%)," +
          "var(--porcelain)",
      }}
    />
  );
}

interface AmbientBackgroundProps {
  /** Positioning/sizing classes. Defaults to a fixed, behind-content layer. */
  className?: string;
}

/**
 * Ambient WebGL backdrop with graceful degradation. Renders the static
 * gradient during SSR/load and permanently on reduced-motion, small screens,
 * or low-core devices; otherwise lazy-loads the R3F scene.
 */
export default function AmbientBackground({
  className = "pointer-events-none absolute inset-0 -z-10",
}: AmbientBackgroundProps) {
  const [enable3d, setEnable3d] = useState(false);

  useEffect(() => {
    // Defer the capability check to the next frame so the initial paint keeps
    // the static fallback (matching SSR) and we avoid a synchronous cascade.
    const id = requestAnimationFrame(() => {
      const reduced = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const lowPower =
        typeof navigator !== "undefined" &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4;
      const smallScreen = window.matchMedia?.("(max-width: 640px)").matches;

      if (!reduced && !lowPower && !smallScreen) {
        setEnable3d(true);
      }
    });

    return () => cancelAnimationFrame(id);
  }, []);

  if (!enable3d) {
    return <GradientFallback className={className} />;
  }

  return (
    <div aria-hidden="true" className={className}>
      <AmbientScene />
    </div>
  );
}
