"use client";

import { useEffect, useState } from "react";

/**
 * Device/environment probe shared by the 3D stages.
 *
 * Returns flags for reduced motion and compact screens, and only flips
 * `mounted` one animation frame after hydration so the WebGL canvas never
 * delays first paint.
 */
export function useSceneEnvironment() {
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

  return { reduced, compact, mounted };
}
