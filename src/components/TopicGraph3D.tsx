"use client";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { catalogue, groupLabel, groups } from "@/algorithms/catalogue";
import { Text3D } from "@/components/render-3d/Text3D";
import { useAppStore } from "@/store/app-store";

const ALGOVERSE_REPO_URL = "https://github.com/versachios/Algoverse";

function buildOrbits() {
  const baseRadius = 2.4;
  const radiusStep = 1.15;
  return groups.map((group, groupIndex) => {
    const radius = baseRadius + groupIndex * radiusStep;
    const items = catalogue.filter((c) => c.group === group);
    const planets = items.map((item, i) => ({
      slug: item.slug,
      name: item.name,
      group: groupLabel(item.group),
      level: item.level,
      renderMode: item.renderMode,
      ready: item.ready,
      phase: (i / items.length) * Math.PI * 2 + groupIndex * 0.4,
      speed: 0.22 / Math.sqrt(radius),
    }));
    return { group, radius, planets };
  });
}

function Sun({ theme }: { theme: "dark" | "light" }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.15;
  });

  const textColor = theme === "light" ? "#1b1815" : "#ece7dc";
  const outlineColor = theme === "light" ? "#f3efe6" : "#0d0c0a";

  return (
    <group>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => window.open(ALGOVERSE_REPO_URL, "_blank", "noopener,noreferrer")}
      >
        <icosahedronGeometry args={[0.56, 2]} />
        <meshStandardMaterial
          color="#d97a4d"
          emissive="#d97a4d"
          emissiveIntensity={hovered ? 1.3 : 0.85}
          roughness={0.3}
          metalness={0.25}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={1.4} color="#d97a4d" distance={14} />
      <Text3D
        position={[0, 0.98, 0]}
        fontSize={0.26}
        color={hovered ? "#d97a4d" : textColor}
        outlineColor={outlineColor}
        outlineWidth={0.015}
      >
        ALGOVERSE
      </Text3D>
      {hovered && (
        <Text3D
          position={[0, 0.68, 0]}
          fontSize={0.14}
          color="#8f897d"
          outlineColor={outlineColor}
          outlineWidth={0.01}
        >
          mở repo GitHub
        </Text3D>
      )}
    </group>
  );
}

function OrbitRing({ radius, theme }: { radius: number; theme: "dark" | "light" }) {
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  }, [radius]);
  return (
    <Line
      points={points}
      color={theme === "light" ? "#b9b09f" : "#3a332c"}
      lineWidth={1}
      transparent
      opacity={0.5}
    />
  );
}

type PlanetItem = ReturnType<typeof buildOrbits>[number]["planets"][number];

function Planet({
  planet,
  radius,
  paused,
  completed,
  theme,
  onHover,
  onNavigate,
}: {
  planet: PlanetItem;
  radius: number;
  paused: boolean;
  completed: boolean;
  theme: "dark" | "light";
  onHover: (p: PlanetItem | null) => void;
  onNavigate: (slug: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(planet.phase);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current) {
      if (!paused && !hovered) {
        angleRef.current += delta * planet.speed;
      }
      groupRef.current.position.set(
        Math.cos(angleRef.current) * radius,
        0,
        Math.sin(angleRef.current) * radius
      );
    }
    if (meshRef.current) {
      const target = hovered ? 1.65 : 1;
      meshRef.current.scale.setScalar(
        THREE.MathUtils.damp(meshRef.current.scale.x, target, 10, delta)
      );
    }
  });

  const color = completed ? "#c9b892" : "#d97a4d";

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(planet);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = "default";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(planet.slug);
        }}
      >
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 1.2 : 0.55}
          roughness={0.35}
          metalness={0.18}
        />
      </mesh>
    </group>
  );
}

function Scene({
  paused,
  theme,
  completedLessons,
  onHover,
}: {
  paused: boolean;
  theme: "dark" | "light";
  completedLessons: string[];
  onHover: (p: PlanetItem | null) => void;
}) {
  const router = useRouter();
  const orbits = useMemo(() => buildOrbits(), []);
  const bg = theme === "light" ? "#f3efe6" : "#0d0c0a";

  return (
    <>
      <color attach="background" args={[bg]} />
      <ambientLight intensity={theme === "light" ? 0.85 : 0.55} color="#f2e9dc" />
      <Sun theme={theme} />
      {orbits.map(({ group, radius, planets }) => (
        <group key={group}>
          <OrbitRing radius={radius} theme={theme} />
          {planets.map((planet) => (
            <Planet
              key={planet.slug}
              planet={planet}
              radius={radius}
              paused={paused}
              completed={completedLessons.includes(planet.slug)}
              theme={theme}
              onHover={onHover}
              onNavigate={(slug) => router.push(`/algorithms/${slug}`)}
            />
          ))}
        </group>
      ))}
      <OrbitControls enablePan={false} minDistance={6} maxDistance={16} />
    </>
  );
}

export function TopicGraph3D() {
  const [key, setKey] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState<PlanetItem | null>(null);
  const theme = useAppStore((s) => s.theme);
  const completedLessons = useAppStore((s) => s.completedLessons);

  return (
    <div className="relative h-full w-full select-none">
      <Canvas
        key={key}
        camera={{ position: [0, 5.4, 12.2], fov: 42 }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setKey((k) => k + 1);
          };
          canvas.addEventListener("webglcontextlost", handleLost, { once: true });
        }}
      >
        <Scene
          paused={paused}
          theme={theme}
          completedLessons={completedLessons}
          onHover={setHovered}
        />
      </Canvas>

      {hovered && (
        <div className="pointer-events-none absolute top-4 left-4 max-w-xs blueprint-frame rounded-md px-3.5 py-2.5 bg-[var(--color-panel-raised)]">
          <div className="text-[11px] font-mono-tech text-[var(--color-muted)]">
            {hovered.group} · {hovered.level} · {hovered.renderMode}
          </div>
          <div className="font-display font-semibold text-sm text-[var(--color-text)] mt-0.5">
            {hovered.name}
          </div>
          <div className="text-[11px] font-mono-tech text-[var(--color-signal-amber)] mt-1">
            Nhấp vào hành tinh để mở bài học →
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute top-3 right-3 control-btn !min-h-[32px] !px-2.5 !py-1 text-[11px]"
      >
        {paused ? "Tiếp tục quay" : "Dừng quay"}
      </button>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--color-muted)]">
        <span>Kéo để xoay bản đồ · Di chuột vào hành tinh để xem tên · Nhấp để mở bài học</span>
        <span className="inline-flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-signal-amber)]" />
            <span>Sẵn sàng</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-signal-gold)]" />
            <span>Đã học</span>
          </span>
        </span>
      </div>
    </div>
  );
}
