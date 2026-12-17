"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Molecular lattice — a CSS 3D composition.
 *
 * Three concentric rings of nodes rotate slowly in perspective; a subtle
 * pointer tilt adds depth on devices with a fine pointer. No WebGL: the whole
 * scene is a handful of divs, so it costs almost nothing and never blocks the
 * page. With `prefers-reduced-motion` the rotation stops and the lattice is
 * shown static. Purely decorative (aria-hidden).
 */

const RINGS = [
  { size: 62, nodes: 6, speed: 0 },
  { size: 86, nodes: 8, speed: 1.4 },
  { size: 100, nodes: 10, speed: 2.6 },
] as const;

export function MoleculeField({ className }: { className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = scene.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: px * 12, y: py * -12 });
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      className={`mol-scene pointer-events-none absolute inset-0 flex items-center justify-center ${className ?? ""}`}
    >
      <div
        className="mol-spin relative h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem]"
        style={{ transform: `rotateX(${tilt.y + 58}deg) rotateZ(${tilt.x}deg)` }}
      >
        {RINGS.map((ring) => (
          <div
            key={ring.size}
            className="mol-ring"
            style={{
              inset: `${(100 - ring.size) / 2}%`,
              transform: `translateZ(${ring.speed * 10}px)`,
            }}
          >
            {Array.from({ length: ring.nodes }).map((_, index) => {
              const angle = (360 / ring.nodes) * index;
              return (
                <span
                  key={angle}
                  className="mol-node"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-50%) translateZ(1px)`,
                    transformOrigin: "50% 100%",
                    animationDelay: `${(index % 4) * 0.9}s`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
