"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Molecular lattice scene (WebGL, React Three Fiber).
 *
 * A rotating cluster of atoms joined by bonds, a wireframe core, and drifting
 * dust — the chemical identity of the company as a real interactive 3D
 * environment. Self-contained: no external models or HDRIs.
 *
 * Performance: fixed small geometry counts, capped DPR, fewer atoms on compact
 * screens, a still frame when `prefers-reduced-motion` is set, and the canvas
 * is lazy-loaded (see hero-stage.tsx) so it never blocks first paint.
 */

const GOLD = "#fcb100";
const GREEN = "#3ea33f";

/** Scene presets — each page picks one so no two pages share the same 3D. */
export type SceneVariant = "lattice" | "weave" | "orbit";

function buildLattice(count: number): { points: THREE.Vector3[]; bonds: [number, number][] } {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 2.1 + ((i * 37) % 10) / 10;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * radius * shell,
        y * shell * 0.85,
        Math.sin(theta) * radius * shell,
      ),
    );
  }

  const bonds: [number, number][] = [];
  points.forEach((point, index) => {
    const nearest = points
      .map((other, otherIndex) => ({ distance: point.distanceTo(other), otherIndex }))
      .filter((entry) => entry.otherIndex !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2);

    for (const entry of nearest) {
      if (entry.distance > 1.9) continue;
      const key: [number, number] =
        index < entry.otherIndex ? [index, entry.otherIndex] : [entry.otherIndex, index];
      if (!bonds.some(([a, b]) => a === key[0] && b === key[1])) bonds.push(key);
    }
  });

  return { points, bonds };
}

function Bond({ start, end }: { start: THREE.Vector3; end: THREE.Vector3 }) {
  const { position, quaternion, length } = useMemo(() => {
    const direction = new THREE.Vector3().subVectors(end, start);
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const rotation = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize(),
    );
    return { position: mid, quaternion: rotation, length: direction.length() };
  }, [start, end]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.016, 0.016, length, 6]} />
      <meshBasicMaterial color={GOLD} transparent opacity={0.28} />
    </mesh>
  );
}

function Cluster({
  atomCount,
  reduced,
  variant,
}: {
  atomCount: number;
  reduced: boolean;
  variant: SceneVariant;
}) {
  const stage = useRef<THREE.Group>(null);
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  const { points, bonds } = useMemo(() => buildLattice(atomCount), [atomCount]);
  const spin = variant === "orbit" ? 0.14 : variant === "weave" ? 0.05 : 0.085;

  useFrame((state, delta) => {
    if (reduced) return;
    const g = group.current;
    const s = stage.current;
    if (!g || !s) return;

    g.rotation.y += delta * spin;
    g.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.12;

    // Pointer parallax: the cluster leans toward the cursor.
    g.rotation.z += (state.pointer.x * 0.45 - g.rotation.z) * 0.02;
    g.rotation.x += (state.pointer.y * 0.3 - g.rotation.x * 0.2) * 0.02;

    if (core.current) {
      core.current.rotation.x += delta * 0.12;
      core.current.rotation.y -= delta * 0.16;
    }

    // Scroll-linked dolly: the whole formation recedes as the hero scrolls away.
    const progress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    s.position.z = -progress * 2.6;
    s.position.y = progress * 0.9;
  });

  return (
    <group ref={stage}>
    <group ref={group}>
      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[index % 5 === 0 ? 0.085 : 0.05, 14, 14]} />
          <meshStandardMaterial
            color={index % 7 === 0 ? GREEN : GOLD}
            emissive={index % 7 === 0 ? GREEN : GOLD}
            emissiveIntensity={0.55}
            roughness={0.35}
            metalness={0.4}
          />
        </mesh>
      ))}

      {bonds.map(([a, b], index) => (
        <Bond key={index} start={points[a]!} end={points[b]!} />
      ))}

      <mesh ref={core}>
        {variant === "orbit" ? (
          <torusKnotGeometry args={[0.75, 0.16, 96, 10]} />
        ) : variant === "weave" ? (
          <octahedronGeometry args={[1.15, 1]} />
        ) : (
          <icosahedronGeometry args={[1.05, 1]} />
        )}
        <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.18} />
      </mesh>
    </group>
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  // Deterministic pseudo-random layout (seeded), so the scene is identical on
  // every render and during server/client hydration.
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    let seed = 0x9e3779b9;
    const next = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0xffffffff;
    };
    for (let i = 0; i < count; i += 1) {
      array[i * 3] = (next() - 0.5) * 16;
      array[i * 3 + 1] = (next() - 0.5) * 10;
      array[i * 3 + 2] = (next() - 0.5) * 8 - 2;
    }
    return array;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.012;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={GOLD} size={0.022} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

export function MoleculeScene({
  reducedMotion = false,
  compact = false,
  variant = "lattice",
}: {
  reducedMotion?: boolean;
  compact?: boolean;
  variant?: SceneVariant;
}) {
  const atomCount = compact ? 26 : 42;
  const dustCount = compact ? 140 : 320;

  return (
    <Canvas
      dpr={[1, compact ? 1.2 : 1.7]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 7.2], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      fallback={<div className="absolute inset-0" aria-hidden="true" />}
    >
      <color attach="background" args={["#0a1507"]} />
      <fog attach="fog" args={["#0a1507", 6, 16]} />

      <ambientLight intensity={0.5} />
      <pointLight position={[6, 4, 6]} intensity={45} color={GOLD} distance={24} />
      <pointLight position={[-7, -4, 2]} intensity={30} color={GREEN} distance={22} />
      <directionalLight position={[0, 6, 4]} intensity={0.7} />

      <Cluster atomCount={atomCount} reduced={reducedMotion} variant={variant} />
      <Dust count={dustCount} />
    </Canvas>
  );
}
