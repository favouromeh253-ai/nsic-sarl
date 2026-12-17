"use client";

import dynamic from "next/dynamic";
import type { SceneVariant } from "./molecule-scene";
import { useSceneEnvironment } from "./use-scene-environment";

const MoleculeScene = dynamic(() => import("./molecule-scene").then((m) => m.MoleculeScene), {
  ssr: false,
  loading: () => null,
});

/**
 * 3D backdrop for inner-page heroes.
 *
 * Same engine as the homepage, but each page picks a different `variant`
 * (lattice / weave / orbit) and therefore a different composition. The canvas
 * is lazily mounted; a static gradient + grid is always present underneath and
 * is also the no-WebGL / reduced-motion fallback.
 */
export function PageScene({ variant = "lattice" }: { variant?: SceneVariant }) {
  const { reduced, compact, mounted } = useSceneEnvironment();

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a1507]" />
      <div className="pattern-grid absolute inset-0 opacity-30" />
      <div
        className="absolute -top-40 right-0 h-[34rem] w-[34rem] rounded-full opacity-[0.18] blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--color-green-500), transparent 65%)",
        }}
      />

      {mounted ? <MoleculeScene variant={variant} reducedMotion={reduced} compact={compact} /> : null}

      {/* Veil so the hero copy stays readable over the canvas. */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1507] via-[#0a1507]/85 to-[#0a1507]/35" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a1507] to-transparent" />
    </div>
  );
}
