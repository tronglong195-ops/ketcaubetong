import { Html, Line, Text } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { defaultBeamSection, findStructuralObject } from "../../data/models/beamModel";
import { useModelStore } from "../../store/modelStore";

const mm = 0.001;
const lengthM = defaultBeamSection.length * mm;
const widthM = defaultBeamSection.width * mm;
const heightM = defaultBeamSection.height * mm;
const coverM = defaultBeamSection.cover * mm;

const topBarDiameter = 16 * mm;
const bottomBarDiameter = 20 * mm;
const stirrupDiameter = 8 * mm;

interface SelectableGroupProps {
  objectId: string;
  children: React.ReactNode;
}

function SelectableGroup({ objectId, children }: SelectableGroupProps) {
  const setSelectedObject = useModelStore((state) => state.setSelectedObject);
  const setHoveredObject = useModelStore((state) => state.setHoveredObject);
  const object = findStructuralObject(objectId);

  function handleSelect(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    setSelectedObject(objectId, object?.focusPoint);
  }

  function handleOver(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    setHoveredObject(objectId);
    document.body.style.cursor = "pointer";
  }

  function handleOut(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    setHoveredObject(null);
    document.body.style.cursor = "";
  }

  return (
    <group onClick={handleSelect} onPointerOver={handleOver} onPointerOut={handleOut}>
      {children}
    </group>
  );
}

interface AnimatedGroupProps {
  target: THREE.Vector3;
  children: React.ReactNode;
}

function AnimatedGroup({ target, children }: AnimatedGroupProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.position.lerp(target, 0.12);
  });
  return <group ref={ref}>{children}</group>;
}

interface BarProps {
  id: string;
  radius: number;
  y: number;
  z: number;
}

function LongitudinalBar({ id, radius, y, z }: BarProps) {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const hoveredObjectId = useModelStore((state) => state.hoveredObjectId);
  const selected = selectedObjectId === id;
  const hovered = hoveredObjectId === id;
  const color = selected ? "#39d3ff" : hovered ? "#ff9a68" : "#f36f45";

  return (
    <mesh position={[0, y, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[radius, radius, lengthM - 0.22, 28]} />
      <meshStandardMaterial color={color} metalness={0.28} roughness={0.38} emissive={selected ? "#124c63" : "#000000"} />
    </mesh>
  );
}

interface StirrupProps {
  x: number;
}

function StirrupFrame({ x }: StirrupProps) {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const hoveredObjectId = useModelStore((state) => state.hoveredObjectId);
  const selected = selectedObjectId === "stirrups";
  const hovered = hoveredObjectId === "stirrups";
  const color = selected ? "#39d3ff" : hovered ? "#ffe08a" : "#f5c542";
  const radius = stirrupDiameter / 2;
  const yTop = heightM / 2 - coverM;
  const yBottom = -heightM / 2 + coverM;
  const zLeft = -widthM / 2 + coverM;
  const zRight = widthM / 2 - coverM;
  const verticalLength = yTop - yBottom;
  const horizontalLength = zRight - zLeft;

  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0, zLeft]} castShadow>
        <cylinderGeometry args={[radius, radius, verticalLength, 12]} />
        <meshStandardMaterial color={color} metalness={0.18} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0, zRight]} castShadow>
        <cylinderGeometry args={[radius, radius, verticalLength, 12]} />
        <meshStandardMaterial color={color} metalness={0.18} roughness={0.42} />
      </mesh>
      <mesh position={[0, yTop, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, horizontalLength, 12]} />
        <meshStandardMaterial color={color} metalness={0.18} roughness={0.42} />
      </mesh>
      <mesh position={[0, yBottom, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, horizontalLength, 12]} />
        <meshStandardMaterial color={color} metalness={0.18} roughness={0.42} />
      </mesh>
      {[
        [0, yTop, zLeft],
        [0, yTop, zRight],
        [0, yBottom, zLeft],
        [0, yBottom, zRight],
      ].map(([cx, cy, cz]) => (
        <mesh key={`${cy}-${cz}`} position={[cx, cy, cz]} castShadow>
          <sphereGeometry args={[radius * 1.12, 10, 10]} />
          <meshStandardMaterial color={color} metalness={0.18} roughness={0.42} />
        </mesh>
      ))}
    </group>
  );
}

function ConcreteBody() {
  const viewMode = useModelStore((state) => state.viewMode);
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const hoveredObjectId = useModelStore((state) => state.hoveredObjectId);
  const sectionCutMm = useModelStore((state) => state.sectionCutMm);
  const cutX = -lengthM / 2 + sectionCutMm * mm;
  const clippingPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), cutX), [cutX]);
  const opacity = viewMode === "xray" ? 0.16 : viewMode === "reinforcement" ? 0.06 : 0.46;
  const selected = selectedObjectId === "beam-concrete" || hoveredObjectId === "beam-concrete";

  return (
    <SelectableGroup objectId="beam-concrete">
      <mesh castShadow receiveShadow>
        <boxGeometry args={[lengthM, heightM, widthM]} />
        <meshPhysicalMaterial
          color={selected ? "#b5d6df" : "#8e969d"}
          transparent
          opacity={opacity}
          roughness={0.82}
          metalness={0}
          depthWrite={opacity > 0.2}
          clippingPlanes={[clippingPlane]}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[lengthM + 0.004, heightM + 0.004, widthM + 0.004]} />
        <meshBasicMaterial color={selected ? "#39d3ff" : "#c8d0d7"} wireframe transparent opacity={selected ? 0.38 : 0.12} />
      </mesh>
    </SelectableGroup>
  );
}

function CoverIndicator() {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const visible = selectedObjectId === "cover-zone";
  if (!visible) return null;
  return (
    <SelectableGroup objectId="cover-zone">
      <mesh>
        <boxGeometry args={[lengthM - 0.08, heightM - coverM * 2, widthM - coverM * 2]} />
        <meshBasicMaterial color="#39d3ff" wireframe transparent opacity={0.55} />
      </mesh>
      <Html position={[lengthM / 2 - 0.7, heightM / 2 + 0.08, widthM / 2 + 0.08]} center>
        <div className="model-tooltip">Cover minh họa: 25 mm</div>
      </Html>
    </SelectableGroup>
  );
}

function ReinforcementCage() {
  const exploded = useModelStore((state) => state.exploded) / 100;
  const topY = heightM / 2 - coverM - topBarDiameter / 2;
  const bottomY = -heightM / 2 + coverM + bottomBarDiameter / 2;
  const stirrupPositions = useMemo(
    () => Array.from({ length: 39 }, (_, index) => -lengthM / 2 + 0.15 + index * 0.15),
    [],
  );

  return (
    <>
      <SelectableGroup objectId="top-bars">
        <AnimatedGroup target={new THREE.Vector3(0, exploded * 0.38, 0)}>
          {[-0.065, 0.065].map((z) => (
            <LongitudinalBar key={z} id="top-bars" radius={topBarDiameter / 2} y={topY} z={z} />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
      <SelectableGroup objectId="bottom-bars">
        <AnimatedGroup target={new THREE.Vector3(0, -exploded * 0.32, 0)}>
          {[-0.074, 0, 0.074].map((z) => (
            <LongitudinalBar key={z} id="bottom-bars" radius={bottomBarDiameter / 2} y={bottomY} z={z} />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
      <SelectableGroup objectId="stirrups">
        <AnimatedGroup target={new THREE.Vector3(0, 0, exploded * 0.42)}>
          {stirrupPositions.map((x) => (
            <StirrupFrame key={x.toFixed(2)} x={x} />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
    </>
  );
}

function SupportsAndLoads() {
  const loadFactor = useModelStore((state) => state.loadFactor);
  const exploded = useModelStore((state) => state.exploded) / 100;
  const showLoad = loadFactor > 1;
  const arrowCount = 7;

  return (
    <group>
      {[-lengthM / 2 + 0.42, lengthM / 2 - 0.42].map((x) => (
        <group key={x} position={[x, -heightM / 2 - 0.16, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={[0.62, 0.08, 0.54]} />
            <meshStandardMaterial color="#2b343d" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.085, 0]} rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.22, 0.22, 0.5]} />
            <meshStandardMaterial color="#44515f" roughness={0.72} />
          </mesh>
        </group>
      ))}
      {showLoad && (
        <SelectableGroup objectId="udl-load">
          {Array.from({ length: arrowCount }, (_, index) => {
            const x = -lengthM / 2 + 0.6 + (index * (lengthM - 1.2)) / (arrowCount - 1);
            const arrowHeight = 0.22 + (loadFactor / 100) * 0.28;
            return (
              <group key={x} position={[x, heightM / 2 + 0.42 + exploded * 0.2, 0]}>
                <mesh position={[0, -arrowHeight / 2, 0]}>
                  <cylinderGeometry args={[0.012, 0.012, arrowHeight, 12]} />
                  <meshStandardMaterial color="#ef4444" emissive="#3a0505" />
                </mesh>
                <mesh position={[0, -arrowHeight - 0.04, 0]} rotation={[Math.PI, 0, 0]}>
                  <coneGeometry args={[0.04, 0.09, 18]} />
                  <meshStandardMaterial color="#ef4444" emissive="#3a0505" />
                </mesh>
              </group>
            );
          })}
          <Line
            points={[
              [-lengthM / 2 + 0.45, heightM / 2 + 0.42, 0],
              [lengthM / 2 - 0.45, heightM / 2 + 0.42, 0],
            ]}
            color="#ef4444"
            lineWidth={2}
          />
        </SelectableGroup>
      )}
    </group>
  );
}

function DimensionOverlay() {
  const showDimensions = useModelStore((state) => state.showDimensions);
  if (!showDimensions) return null;
  const y = -heightM / 2 - 0.38;
  const z = widthM / 2 + 0.22;
  return (
    <group>
      <Line
        points={[
          [-lengthM / 2, y, z],
          [lengthM / 2, y, z],
        ]}
        color="#39d3ff"
        lineWidth={1.5}
      />
      <Line
        points={[
          [-lengthM / 2, y - 0.05, z],
          [-lengthM / 2, y + 0.05, z],
        ]}
        color="#39d3ff"
        lineWidth={1.5}
      />
      <Line
        points={[
          [lengthM / 2, y - 0.05, z],
          [lengthM / 2, y + 0.05, z],
        ]}
        color="#39d3ff"
        lineWidth={1.5}
      />
      <Text position={[0, y - 0.08, z]} fontSize={0.06} color="#39d3ff" anchorX="center" anchorY="middle">
        L = 6000 mm
      </Text>
    </group>
  );
}

function HoverTooltip() {
  const hoveredObjectId = useModelStore((state) => state.hoveredObjectId);
  const object = hoveredObjectId ? findStructuralObject(hoveredObjectId) : undefined;
  if (!object) return null;
  return (
    <Html position={object.focusPoint} center distanceFactor={8}>
      <div className="model-tooltip">
        <strong>{object.name}</strong>
        <span>{String(object.metadata["Vai trò"] ?? object.metadata["Ghi chú"] ?? "Đối tượng mô hình")}</span>
      </div>
    </Html>
  );
}

export function ReinforcedConcreteBeam3D() {
  const exploded = useModelStore((state) => state.exploded) / 100;

  return (
    <group>
      <SelectableGroup objectId="beam-b1">
        <AnimatedGroup target={new THREE.Vector3(0, exploded * 0.16, 0)}>
          <ConcreteBody />
          <CoverIndicator />
        </AnimatedGroup>
      </SelectableGroup>
      <ReinforcementCage />
      <SupportsAndLoads />
      <DimensionOverlay />
      <HoverTooltip />
    </group>
  );
}
