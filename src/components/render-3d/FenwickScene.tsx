"use client";

import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Text3D } from "@/components/render-3d/Text3D";
import type { FenwickRole, FenwickStep } from "@/algorithms/types";

const SPACING = 0.8;
const LEVEL_H = 0.72;
const BIT_Y0 = 1.15;

const ROLE_COLOR: Record<FenwickRole, string> = {
  idle: "#2b2723",
  active: "#d97a4d",
  path: "#c9b892",
};

function CameraRig({ n }: { n: number }) {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    camera.position.set(0, 3.4, Math.max(8, n * 0.75 + 3));
    camera.lookAt(0, 1.4, 0);
  }, [camera, n]);
  return null;
}

export function FenwickScene({ step, interactive = true, compact = false }: { step: FenwickStep; interactive?: boolean; compact?: boolean }) {
  const { n, array, tree, nodeStates, cover } = step;
  const xOf = (i: number) => (i - 1 - (n - 1) / 2) * SPACING;
  const ps = compact ? 0.3 : 0.45;

  return (
    <Canvas shadows camera={{ position: [0, 3.4, 9], fov: 42 }} dpr={[1, 1.5]}>
      <color attach="background" args={["#0d0c0a"]} />
      <fog attach="fog" args={["#0d0c0a", 14, 30]} />
      <ambientLight intensity={0.6} color="#f2e9dc" />
      <directionalLight position={[4, 6, 5]} intensity={1} color="#e0a67c" castShadow />
      <CameraRig n={n} />
      <gridHelper args={[24, 24, "#2b2723", "#211e1a"]} position={[0, -0.3, 0]} />

      {/* original array a[1..n] */}
      {array.map((v, k) => {
        const i = k + 1;
        const covered = !!cover && i >= cover[0] && i <= cover[1];
        return (
          <group key={`a${i}`} position={[xOf(i), 0.1, 0]}>
            <mesh>
              <boxGeometry args={[SPACING - 0.1, 0.5, 0.6]} />
              <meshStandardMaterial
                color={covered ? "#d97a4d" : "#3a332c"}
                emissive={covered ? "#d97a4d" : "#000000"}
                emissiveIntensity={covered ? 0.45 : 0}
                roughness={0.4}
              />
            </mesh>
            <Text3D position={[0, 0, 0.32]} fontSize={0.3} color="#ece7dc" pixelScale={ps} maxWidth={SPACING - 0.2}>
              {String(v)}
            </Text3D>
            <Text3D position={[0, -0.5, 0.2]} fontSize={0.2} color="#8f897d" pixelScale={compact ? 0.3 : 0.5}>
              {String(i)}
            </Text3D>
          </group>
        );
      })}

      {/* BIT nodes: bit[i] spans lowbit(i) cells ending at i, stacked by level */}
      {tree.map((v, k) => {
        const i = k + 1;
        const lb = i & -i;
        const level = Math.log2(lb);
        const lo = i - lb + 1;
        const cx = (xOf(lo) + xOf(i)) / 2;
        const role = nodeStates[i] ?? "idle";
        const w = lb * SPACING - 0.1;
        const y = BIT_Y0 + level * LEVEL_H;
        return (
          <group key={`b${i}`} position={[cx, y, 0]}>
            <mesh>
              <boxGeometry args={[w, 0.52, 0.6]} />
              <meshStandardMaterial
                color={ROLE_COLOR[role]}
                emissive={ROLE_COLOR[role]}
                emissiveIntensity={role === "idle" ? 0.1 : 0.5}
                roughness={0.4}
                metalness={0.15}
              />
            </mesh>
            <Text3D position={[0, 0.04, 0.32]} fontSize={0.3} color={role === "path" ? "#0d0c0a" : "#ece7dc"} pixelScale={ps} maxWidth={Math.max(0.3, w - 0.1)}>
              {v === null ? "·" : String(v)}
            </Text3D>
            <Text3D position={[0, -0.36, 0.32]} fontSize={0.16} color="#8f897d" pixelScale={compact ? 0.3 : 0.5} renderOrder={20}>
              {`bit[${i}]`}
            </Text3D>
          </group>
        );
      })}

      <OrbitControls
        enabled={interactive}
        enablePan={false}
        target={[0, 1.4, 0]}
        minDistance={5}
        maxDistance={Math.max(16, n * 1.4)}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2.05}
      />
    </Canvas>
  );
}
