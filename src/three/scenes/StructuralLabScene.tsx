import { AdaptiveDpr, Environment, GizmoHelper, GizmoViewport, Grid, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { ReinforcedConcreteBeam3D } from "../models/ReinforcedConcreteBeam3D";
import { useModelStore } from "../../store/modelStore";

function CameraFocusRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const camera = useThree((state) => state.camera);
  const focusPoint = useModelStore((state) => state.focusPoint);
  const activeModelId = useModelStore((state) => state.activeModelId);
  const target = useMemo(() => new THREE.Vector3(...focusPoint), [focusPoint]);
  const offset = useMemo(() => {
    if (activeModelId === "slab") return new THREE.Vector3(3.4, 2.0, 3.1);
    if (activeModelId === "column") return new THREE.Vector3(2.2, 1.6, 2.3);
    return new THREE.Vector3(2.8, 1.4, 2.4);
  }, [activeModelId]);

  useEffect(() => {
    camera.position.lerp(target.clone().add(offset), 0.35);
  }, [camera, offset, target]);

  useFrame(() => {
    if (!controlsRef.current) return;
    controlsRef.current.target.lerp(target, 0.1);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={1.2}
      maxDistance={8}
      touches={{
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
    />
  );
}

function SceneContents() {
  const showGrid = useModelStore((state) => state.showGrid);
  const showAxis = useModelStore((state) => state.showAxis);
  const activeModelId = useModelStore((state) => state.activeModelId);
  const gridY = activeModelId === "column" ? -0.08 : activeModelId === "slab" ? -0.22 : -0.48;

  return (
    <>
      <color attach="background" args={["#0d1116"]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 3]} intensity={2.1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#39d3ff" />
      <Suspense fallback={null}>
        <ReinforcedConcreteBeam3D />
        <Environment preset="city" />
      </Suspense>
      {showGrid && <Grid position={[0, gridY, 0]} args={[8, 4]} cellSize={0.25} sectionSize={1} fadeDistance={9} infiniteGrid />}
      {showAxis && (
        <GizmoHelper alignment="bottom-right" margin={[76, 76]}>
          <GizmoViewport axisColors={["#ef4444", "#22c55e", "#39d3ff"]} labelColor="#ffffff" />
        </GizmoHelper>
      )}
      <CameraFocusRig />
      <AdaptiveDpr pixelated />
    </>
  );
}

export function StructuralLabScene() {
  return (
    <Canvas
      className="lab-canvas"
      shadows
      camera={{ position: [3.2, 1.65, 2.7], fov: 42, near: 0.05, far: 100 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, localClippingEnabled: true, powerPreference: "high-performance" }}
    >
      <SceneContents />
    </Canvas>
  );
}
