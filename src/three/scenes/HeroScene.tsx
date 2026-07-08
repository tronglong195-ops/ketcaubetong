import { OrbitControls, Text } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

interface BeamProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  length?: number;
}

function Beam({ position, rotation = [0, 0, 0], length = 3.4 }: BeamProps) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[length, 0.18, 0.18]} />
        <meshStandardMaterial color="#9aa3ab" transparent opacity={0.62} roughness={0.78} />
      </mesh>
      {[-0.055, 0.055].map((z) => (
        <mesh key={z} position={[0, -0.05, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.012, 0.012, length * 0.94, 16]} />
          <meshStandardMaterial color="#f36f45" metalness={0.28} roughness={0.38} />
        </mesh>
      ))}
    </group>
  );
}

function Column({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.24, 1.45, 0.24]} />
        <meshStandardMaterial color="#8e969d" transparent opacity={0.7} roughness={0.82} />
      </mesh>
      {[
        [-0.07, -0.07],
        [0.07, -0.07],
        [-0.07, 0.07],
        [0.07, 0.07],
      ].map(([rx, rz]) => (
        <mesh key={`${rx}-${rz}`} position={[rx, 0, rz]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, 1.36, 14]} />
          <meshStandardMaterial color="#f36f45" metalness={0.25} roughness={0.4} />
        </mesh>
      ))}
      {Array.from({ length: 8 }, (_, index) => (
        <mesh key={index} position={[0, -0.58 + index * 0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.11, 0.006, 8, 32]} />
          <meshStandardMaterial color="#f5c542" metalness={0.2} roughness={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function LoadArrow({ x, z, delay }: { x: number; z: number; delay: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = 1.08 + Math.sin(state.clock.elapsedTime * 1.8 + delay) * 0.035;
  });
  return (
    <group ref={ref} position={[x, 1.08, z]}>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.26, 12]} />
        <meshStandardMaterial color="#ef4444" emissive="#370606" />
      </mesh>
      <mesh position={[0, -0.31, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.04, 0.08, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#370606" />
      </mesh>
    </group>
  );
}

function StructuralFrameHero() {
  const groupRef = useRef<THREE.Group>(null);
  const slabBars = useMemo(() => Array.from({ length: 8 }, (_, i) => -1.2 + i * 0.34), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.025;
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.55, 0]}>
      <mesh position={[0, 0.75, 0]} receiveShadow>
        <boxGeometry args={[3.5, 0.12, 2.35]} />
        <meshStandardMaterial color="#8e969d" transparent opacity={0.34} roughness={0.82} />
      </mesh>
      {slabBars.map((z) => (
        <mesh key={`x-${z}`} position={[0, 0.72, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 3.18, 12]} />
          <meshStandardMaterial color="#f36f45" roughness={0.42} />
        </mesh>
      ))}
      {slabBars.map((x) => (
        <mesh key={`z-${x}`} position={[x, 0.735, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.007, 0.007, 2.1, 12]} />
          <meshStandardMaterial color="#f5c542" roughness={0.42} />
        </mesh>
      ))}
      <Beam position={[0, 0.58, -1.08]} />
      <Beam position={[0, 0.58, 1.08]} />
      <Beam position={[-1.62, 0.58, 0]} rotation={[0, Math.PI / 2, 0]} length={2.3} />
      <Beam position={[1.62, 0.58, 0]} rotation={[0, Math.PI / 2, 0]} length={2.3} />
      <Beam position={[0, 0.61, 0]} length={3.2} />
      {[-1.55, 1.55].map((x) => [-1.02, 1.02].map((z) => <Column key={`${x}-${z}`} x={x} z={z} />))}
      {[-1.1, 0, 1.1].map((x, index) => (
        <LoadArrow key={x} x={x} z={0} delay={index * 0.7} />
      ))}
      <Text position={[0, 1.35, 0]} fontSize={0.11} color="#39d3ff" anchorX="center">
        3D RC structural system
      </Text>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      className="hero-canvas"
      shadows
      camera={{ position: [3.6, 2.2, 4.2], fov: 42 }}
      dpr={[1, 1.65]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#0d1116"]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 4]} intensity={2.1} castShadow />
      <directionalLight position={[-5, 2, -3]} intensity={0.8} color="#39d3ff" />
      <Suspense fallback={null}>
        <StructuralFrameHero />
      </Suspense>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.2} />
    </Canvas>
  );
}
