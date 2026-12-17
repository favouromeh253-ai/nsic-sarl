"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/**
 * Lazy 3D stage.
 *
 * The WebGL canvas is code-split and mounted one frame after hydration, so the
 * hero text paints immediately even on a slow connection. A static gradient
 * + grid sits underneath at all times, which is also the fallback when WebGL is
 * unavailable or the visitor prefers reduced motion.
 */
const MoleculeScene = dynamic(() => import("./molecule-scene").then((m) => m.MoleculeScene), {
  ssr: false,
  loading: () => null,
});

export function HeroStage() {
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px)");

    const sync = () => {
      setReduced(motion.matches);
      setCompact(small.matches);
    };
    sync();

    motion.addEventListener("change", sync);
    small.addEventListener("change", sync);

    const frame = requestAnimationFrame(() => setMounted(true));

    return () => {
      motion.removeEventListener("change", sync);
      small.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Static base — always present, also the no-WebGL fallback. */}
      <div className="absolute inset-0 bg-[#0a1507]" />
      <div className="pattern-grid absolute inset-0 opacity-40" />
      <div
        className="absolute -top-48 left-1/3 h-[40rem] w-[40rem] rounded-full opacity-[0.2] blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-green-500), transparent 65%)",
        }}
      />
      <div
        className="absolute -right-40 -bottom-48 h-[34rem] w-[34rem] rounded-full opacity-[0.14] blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-gold-500), transparent 65%)",
        }}
      />

      {mounted ? <MoleculeScene reducedMotion={reduced} compact={compact} /> : null}

      {/* Readability veil over the canvas. */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1507] via-[#0a1507]/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-surface-inverse to-transparent" />
    </div>
  );
}
