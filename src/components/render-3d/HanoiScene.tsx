"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Text3D } from "@/components/render-3d/Text3D";
import type { HanoiStep } from "@/algorithms/types";

const PEG_X = [-3.6, 0, 3.6];
const DISK_H = 0.32;
const DISK_GAP = 0.02;
const BASE_Y = 0.2;
const PALETTE = ["#d97a4d", "#c9b892", "#a54a3a", "#e0a67c", "#8f897d", "#ece7dc"];

const slotY = (k: number) => BASE_Y + DISK_H / 2 + k * (DISK_H + DISK_GAP);
const radiusOf = (size: number) => 0.3 + size * 0.2;

function Disk({ size, x, y, liftY, hot, compact }: { size: number; x: number; y: number; liftY: number; hot: boolean; compact: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const pos = useRef<{ x: number; y: number } | null>(null);
  const color = PALETTE[(size - 1) % PALETTE.length];
  const r = radiusOf(size);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    if (!pos.current) pos.current = { x, y };
    const p = pos.current;
    // Lift → slide → drop: the disk only travels sideways once it is above the pegs.
    const moving = Math.abs(x - p.x) > 0.05;
    p.y = THREE.MathUtils.damp(p.y, moving ? liftY : y, 9, delta);
    if (!moving || p.y > liftY - 0.25) p.x = THREE.MathUtils.damp(p.x, x, 7, delta);
    g.position.set(p.x, p.y, 0);
  });

  return (
    <group ref={ref} position={[x, y, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[r, r, DISK_H, 40]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hot ? 0.55 : 0.12} roughness={0.4} metalness={0.15} />
      </mesh>
      <Text3D position={[0, 0, r + 0.02]} fontSize={0.3} color="#0d0c0a" pixelScale={compact ? 0.3 : 0.45} maxWidth={0.4}>
        {String(size)}
      </Text3D>
    </group>
  );
}

export function HanoiScene({ step, interactive = true, compact = false }: { step: HanoiStep; interactive?: boolean; compact?: boolean }) {
  const { pegs, numDisks, moved, moveTo } = step;
  const pegHeight = numDisks * (DISK_H + DISK_GAP) + 0.8;
  const liftY = BASE_Y + pegHeight + 0.5;

  const disks = useMemo(() => {
    const list: { size: number; peg: number; level: number }[] = [];
    pegs.forEach((stack, peg) => stack.forEach((size, level) => list.push({ size, peg, level })));
    return list.sort((a, b) => a.size - b.size);
  }, [pegs]);

  return (
    <Canvas shadows camera={{ position: [0, 4.2, 11], fov: 42 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#0d0c0a"]} />
      <fog attach="fog" args={["#0d0c0a", 12, 24]} />
      <ambientLight intensity={0.6} color="#f2e9dc" />
      <directionalLight position={[4, 8, 5]} intensity={1} color="#e0a67c" castShadow />
      <mesh position={[0, BASE_Y / 2, 0]} receiveShadow>
        <boxGeometry args={[10.6, BASE_Y, 2.4]} />
        <meshStandardMaterial color="#2b2723" roughness={0.6} />
      </mesh>
      {PEG_X.map((px, i) => (
        <group key={i}>
          <mesh position={[px, BASE_Y + pegHeight / 2, 0]}>
            <cylinderGeometry args={[0.07, 0.07, pegHeight, 16]} />
            <meshStandardMaterial color={moveTo === i ? "#d97a4d" : "#8f897d"} emissive={moveTo === i ? "#d97a4d" : "#000000"} emissiveIntensity={0.4} roughness={0.5} />
          </mesh>
          <Text3D position={[px, -0.35, 1.2]} fontSize={0.36} color={moveTo === i ? "#d97a4d" : "#8f897d"} pixelScale={compact ? 0.3 : 0.5}>
            {["A", "B", "C"][i]}
          </Text3D>
        </group>
      ))}
      {disks.map((d) => (
        <Disk key={d.size} size={d.size} x={PEG_X[d.peg]} y={slotY(d.level)} liftY={liftY} hot={moved === d.size} compact={compact} />
      ))}
      <OrbitControls
        enabled={interactive}
        enablePan={false}
        target={[0, 1.6, 0]}
        minDistance={6}
        maxDistance={18}
        minPolarAngle={0.4}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  );
}
