"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Text3D } from "@/components/render-3d/Text3D";
import * as THREE from "three";
import type { ArrayStep, IndexRole } from "@/algorithms/types";
import { useAppStore } from "@/store/app-store";

const ROLE_COLOR: Record<IndexRole, string> = {
  default: "#3a342e",
  comparing: "#d97a4d",
  swapping: "#c75b49",
  sorted: "#c9b892",
  pointer: "#d97a4d",
  eliminated: "#211e1a",
};

function Bar({
  value,
  absMax,
  x,
  role,
  label,
  compact,
  textColor,
}: {
  value: number;
  absMax: number;
  x: number;
  role: IndexRole;
  label?: string;
  compact?: boolean;
  textColor: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetHeight = Math.max(0.2, (Math.abs(value) / absMax) * 3.2);
  const targetY = value < 0 ? -targetHeight / 2 : targetHeight / 2;
  const targetColor = useMemo(() => new THREE.Color(ROLE_COLOR[role]), [role]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.scale.y = THREE.MathUtils.damp(mesh.scale.y, targetHeight, 9, delta);
    mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 9, delta);
    const mat = mesh.material as THREE.MeshStandardMaterial;
    mat.color.lerp(targetColor, Math.min(1, delta * 9));
    mat.emissive.lerp(targetColor, Math.min(1, delta * 5) * 0.18);
  });

  return (
    <group position={[x, 0, 0]}>
      <mesh ref={meshRef} position={[0, targetY, 0]} castShadow>
        <boxGeometry args={[0.7, 1, 0.7]} />
        <meshStandardMaterial color={ROLE_COLOR.default} roughness={0.35} metalness={0.15} />
      </mesh>
      <Text3D
        position={[0, value < 0 ? -targetHeight - 0.35 : -0.35, 0]}
        fontSize={0.28}
        color={textColor}
        anchorX="center"
        anchorY="middle"
        pixelScale={compact ? 0.45 : 1}
      >
        {String(value)}
      </Text3D>
      {label && (
        <Text3D
          position={[0, value < 0 ? 0.45 : targetHeight + 0.45, 0]}
          fontSize={0.24}
          color="#d97a4d"
          anchorX="center"
          anchorY="middle"
          pixelScale={compact ? 0.45 : 1}
        >
          {label}
        </Text3D>
      )}
    </group>
  );
}

export function BarsScene({
  step,
  interactive = true,
  compact = false,
}: {
  step: ArrayStep;
  interactive?: boolean;
  compact?: boolean;
}) {
  const { array, highlights } = step;
  const theme = useAppStore((s) => s.theme);
  const absMax = Math.max(1, ...array.map((v) => Math.abs(v)));
  const spacing = 1.0;
  const offset = ((array.length - 1) * spacing) / 2;
  const roleByIndex = useMemo(() => {
    const m = new Map<number, { role: IndexRole; label?: string }>();
    for (const h of highlights) m.set(h.index, { role: h.role, label: h.label });
    return m;
  }, [highlights]);

  const bg = theme === "light" ? "#f3efe6" : "#0d0c0a";
  const textColor = theme === "light" ? "#1b1815" : "#989185";

  return (
    <Canvas shadows camera={{ position: [0, 3.4, 7.5], fov: 42 }} dpr={[1, 1.5]}>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 8, 16]} />
      <ambientLight intensity={theme === "light" ? 0.85 : 0.6} color="#f2e9dc" />
      <directionalLight position={[4, 6, 3]} intensity={1} color="#e0a67c" castShadow />
      <gridHelper
        args={[20, 20, theme === "light" ? "#c9c1b2" : "#2b2723", theme === "light" ? "#e3ddd0" : "#211e1a"]}
        position={[0, 0, 0]}
      />
      {array.map((v, i) => (
        <Bar
          key={i}
          value={v}
          absMax={absMax}
          x={i * spacing - offset}
          role={roleByIndex.get(i)?.role ?? "default"}
          label={roleByIndex.get(i)?.label}
          compact={compact}
          textColor={textColor}
        />
      ))}
      <OrbitControls
        enabled={interactive}
        enablePan={false}
        minDistance={5}
        maxDistance={14}
        minPolarAngle={0.3}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}
