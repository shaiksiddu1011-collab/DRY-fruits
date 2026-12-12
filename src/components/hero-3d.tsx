"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type NutKind = "almond" | "cashew" | "pistachio" | "walnut" | "berry";
type NutProps = { position: [number, number, number]; scale: number; color: string; kind: NutKind; phase: number };

function Nut({ position, scale, color, kind, phase }: NutProps) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * (0.12 + scale * 0.04);
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.55 + phase) * 0.16;
    group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 + phase) * 0.12;
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {kind === "almond" && <mesh rotation={[0.25, 0.2, 0.55]}><sphereGeometry args={[0.55, 24, 18]} /><meshStandardMaterial color={color} roughness={0.82} /></mesh>}
      {kind === "cashew" && <mesh rotation={[0.25, 0.2, 0.4]}><torusGeometry args={[0.38, 0.17, 12, 32, Math.PI * 1.55]} /><meshStandardMaterial color={color} roughness={0.72} /></mesh>}
      {kind === "pistachio" && <><mesh rotation={[0.25, 0.3, 0.5]} scale={[0.72, 1, 0.48]}><sphereGeometry args={[0.5, 24, 18]} /><meshStandardMaterial color={color} roughness={0.8} /></mesh><mesh rotation={[0.25, 0.3, 0.5]} position={[0, 0, 0.18]} scale={[0.32, 0.55, 0.22]}><sphereGeometry args={[0.5, 20, 16]} /><meshStandardMaterial color="#b9a56f" roughness={0.9} /></mesh></>}
      {kind === "walnut" && <><mesh position={[-0.19, 0, 0]} scale={[0.42, 0.48, 0.42]}><dodecahedronGeometry args={[0.5, 1]} /><meshStandardMaterial color={color} roughness={1} /></mesh><mesh position={[0.19, 0, 0]} scale={[0.42, 0.48, 0.42]}><dodecahedronGeometry args={[0.5, 1]} /><meshStandardMaterial color={color} roughness={1} /></mesh></>}
      {kind === "berry" && <mesh><icosahedronGeometry args={[0.36, 2]} /><meshStandardMaterial color={color} roughness={0.45} /></mesh>}
    </group>
  );
}

function FruitCloud() {
  const group = useRef<THREE.Group>(null);
  const fruits = useMemo<NutProps[]>(() => [
    { position: [1.7, 0.35, 0], scale: 1.05, color: "#b77a3c", kind: "almond", phase: 0.2 },
    { position: [2.45, -0.9, -0.6], scale: 0.8, color: "#d4a36b", kind: "cashew", phase: 1.4 },
    { position: [0.65, -1.25, 0.3], scale: 0.9, color: "#8d9a51", kind: "pistachio", phase: 2.2 },
    { position: [3.05, 0.8, -0.8], scale: 0.78, color: "#8c5735", kind: "walnut", phase: 0.8 },
    { position: [0.2, 0.95, -0.3], scale: 0.56, color: "#a85b48", kind: "berry", phase: 2.8 },
    { position: [2.1, 1.55, -0.4], scale: 0.48, color: "#d7ad78", kind: "almond", phase: 1.9 },
    { position: [3.35, -0.25, 0.1], scale: 0.48, color: "#a7a76a", kind: "pistachio", phase: 3.2 },
    { position: [1.15, -0.2, -1], scale: 0.58, color: "#c48a52", kind: "cashew", phase: 4.1 },
    { position: [2.9, 1.7, -1], scale: 0.38, color: "#a85b48", kind: "berry", phase: 5.2 },
  ], []);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.11 + (state.pointer.x * 0.07);
    group.current.rotation.x = -state.pointer.y * 0.045;
  });
  return <group ref={group}>{fruits.map((fruit, index) => <Nut key={index} {...fruit} />)}</group>;
}

export function Hero3D() {
  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="hero-3d-fallback" />}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.8} />
          <directionalLight position={[4, 5, 5]} intensity={3.2} color="#fff0d7" />
          <pointLight position={[-3, -2, 2]} intensity={1.3} color="#b6c98b" />
          <FruitCloud />
        </Suspense>
      </Canvas>
    </div>
  );
}
