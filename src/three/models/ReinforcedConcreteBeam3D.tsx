import { Html, Line, Text } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { defaultBeamSection, findStructuralObject } from "../../data/models/beamModel";
import { useModelStore } from "../../store/modelStore";

const mm = 0.001;

const beamLengthM = defaultBeamSection.length * mm;
const beamWidthM = defaultBeamSection.width * mm;
const beamHeightM = defaultBeamSection.height * mm;
const beamCoverM = defaultBeamSection.cover * mm;
const topBarDiameter = 16 * mm;
const bottomBarDiameter = 20 * mm;
const stirrupDiameter = 8 * mm;

const slabLengthM = 5.4;
const slabWidthM = 3.6;
const slabThicknessM = 0.16;
const slabCoverM = 0.02;
const columnSizeM = 0.3;
const columnHeightM = 3.2;

interface SelectableGroupProps {
  objectId: string;
  children: ReactNode;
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
  children: ReactNode;
}

function AnimatedGroup({ target, children }: AnimatedGroupProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    ref.current.position.lerp(target, 0.12);
  });
  return <group ref={ref}>{children}</group>;
}

function useObjectVisualState(id: string) {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const hoveredObjectId = useModelStore((state) => state.hoveredObjectId);
  return {
    selected: selectedObjectId === id,
    hovered: hoveredObjectId === id,
  };
}

function useConcreteOpacity() {
  const viewMode = useModelStore((state) => state.viewMode);
  if (viewMode === "xray") return 0.16;
  if (viewMode === "reinforcement") return 0.06;
  return 0.46;
}

function RebarMaterial({ color, selected }: { color: string; selected: boolean }) {
  return <meshStandardMaterial color={color} metalness={0.26} roughness={0.38} emissive={selected ? "#124c63" : "#000000"} />;
}

interface BarProps {
  id: string;
  radius: number;
  length: number;
  position: [number, number, number];
  axis: "x" | "y" | "z";
  baseColor?: string;
}

function RoundBar({ id, radius, length, position, axis, baseColor = "#f36f45" }: BarProps) {
  const { selected, hovered } = useObjectVisualState(id);
  const color = selected ? "#39d3ff" : hovered ? "#ff9a68" : baseColor;
  const rotation: [number, number, number] =
    axis === "x" ? [0, 0, Math.PI / 2] : axis === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0];

  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry args={[radius, radius, length, 24]} />
      <RebarMaterial color={color} selected={selected} />
    </mesh>
  );
}

function BeamStirrupFrame({ x }: { x: number }) {
  const { selected, hovered } = useObjectVisualState("stirrups");
  const color = selected ? "#39d3ff" : hovered ? "#ffe08a" : "#f5c542";
  const radius = stirrupDiameter / 2;
  const yTop = beamHeightM / 2 - beamCoverM;
  const yBottom = -beamHeightM / 2 + beamCoverM;
  const zLeft = -beamWidthM / 2 + beamCoverM;
  const zRight = beamWidthM / 2 - beamCoverM;
  const verticalLength = yTop - yBottom;
  const horizontalLength = zRight - zLeft;

  return (
    <group position={[x, 0, 0]}>
      <RoundBar id="stirrups" radius={radius} length={verticalLength} position={[0, 0, zLeft]} axis="y" baseColor={color} />
      <RoundBar id="stirrups" radius={radius} length={verticalLength} position={[0, 0, zRight]} axis="y" baseColor={color} />
      <RoundBar id="stirrups" radius={radius} length={horizontalLength} position={[0, yTop, 0]} axis="z" baseColor={color} />
      <RoundBar id="stirrups" radius={radius} length={horizontalLength} position={[0, yBottom, 0]} axis="z" baseColor={color} />
    </group>
  );
}

function BeamConcreteBody() {
  const opacity = useConcreteOpacity();
  const { selected, hovered } = useObjectVisualState("beam-concrete");
  const sectionCutMm = useModelStore((state) => state.sectionCutMm);
  const cutX = -beamLengthM / 2 + sectionCutMm * mm;
  const clippingPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(-1, 0, 0), cutX), [cutX]);

  return (
    <SelectableGroup objectId="beam-concrete">
      <mesh castShadow receiveShadow>
        <boxGeometry args={[beamLengthM, beamHeightM, beamWidthM]} />
        <meshPhysicalMaterial
          color={selected || hovered ? "#b5d6df" : "#8e969d"}
          transparent
          opacity={opacity}
          roughness={0.82}
          metalness={0}
          depthWrite={opacity > 0.2}
          clippingPlanes={[clippingPlane]}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[beamLengthM + 0.004, beamHeightM + 0.004, beamWidthM + 0.004]} />
        <meshBasicMaterial color={selected || hovered ? "#39d3ff" : "#c8d0d7"} wireframe transparent opacity={selected || hovered ? 0.38 : 0.12} />
      </mesh>
    </SelectableGroup>
  );
}

function BeamCoverIndicator() {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  if (selectedObjectId !== "cover-zone") return null;
  return (
    <SelectableGroup objectId="cover-zone">
      <mesh>
        <boxGeometry args={[beamLengthM - 0.08, beamHeightM - beamCoverM * 2, beamWidthM - beamCoverM * 2]} />
        <meshBasicMaterial color="#39d3ff" wireframe transparent opacity={0.55} />
      </mesh>
      <Html position={[beamLengthM / 2 - 0.7, beamHeightM / 2 + 0.08, beamWidthM / 2 + 0.08]} center>
        <div className="model-tooltip">Cover minh họa: 25 mm</div>
      </Html>
    </SelectableGroup>
  );
}

function BeamReinforcementCage() {
  const exploded = useModelStore((state) => state.exploded) / 100;
  const topY = beamHeightM / 2 - beamCoverM - topBarDiameter / 2;
  const bottomY = -beamHeightM / 2 + beamCoverM + bottomBarDiameter / 2;
  const stirrupPositions = useMemo(
    () => Array.from({ length: 39 }, (_, index) => -beamLengthM / 2 + 0.15 + index * 0.15),
    [],
  );

  return (
    <>
      <SelectableGroup objectId="top-bars">
        <AnimatedGroup target={new THREE.Vector3(0, exploded * 0.38, 0)}>
          {[-0.065, 0.065].map((z) => (
            <RoundBar key={z} id="top-bars" radius={topBarDiameter / 2} length={beamLengthM - 0.22} position={[0, topY, z]} axis="x" />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
      <SelectableGroup objectId="bottom-bars">
        <AnimatedGroup target={new THREE.Vector3(0, -exploded * 0.32, 0)}>
          {[-0.074, 0, 0.074].map((z) => (
            <RoundBar key={z} id="bottom-bars" radius={bottomBarDiameter / 2} length={beamLengthM - 0.22} position={[0, bottomY, z]} axis="x" />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
      <SelectableGroup objectId="stirrups">
        <AnimatedGroup target={new THREE.Vector3(0, 0, exploded * 0.42)}>
          {stirrupPositions.map((x) => (
            <BeamStirrupFrame key={x.toFixed(2)} x={x} />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
    </>
  );
}

function BeamSupportsAndLoads() {
  const loadFactor = useModelStore((state) => state.loadFactor);
  const exploded = useModelStore((state) => state.exploded) / 100;
  const showLoad = loadFactor > 1;
  const arrowCount = 7;

  return (
    <group>
      {[-beamLengthM / 2 + 0.42, beamLengthM / 2 - 0.42].map((x) => (
        <group key={x} position={[x, -beamHeightM / 2 - 0.16, 0]}>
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
            const x = -beamLengthM / 2 + 0.6 + (index * (beamLengthM - 1.2)) / (arrowCount - 1);
            const arrowHeight = 0.22 + (loadFactor / 100) * 0.28;
            return (
              <group key={x} position={[x, beamHeightM / 2 + 0.42 + exploded * 0.2, 0]}>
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
              [-beamLengthM / 2 + 0.45, beamHeightM / 2 + 0.42, 0],
              [beamLengthM / 2 - 0.45, beamHeightM / 2 + 0.42, 0],
            ]}
            color="#ef4444"
            lineWidth={2}
          />
        </SelectableGroup>
      )}
    </group>
  );
}

function BeamDimensionOverlay() {
  const showDimensions = useModelStore((state) => state.showDimensions);
  if (!showDimensions) return null;
  const y = -beamHeightM / 2 - 0.38;
  const z = beamWidthM / 2 + 0.22;
  return (
    <group>
      <Line
        points={[
          [-beamLengthM / 2, y, z],
          [beamLengthM / 2, y, z],
        ]}
        color="#39d3ff"
        lineWidth={1.5}
      />
      <Line points={[[-beamLengthM / 2, y - 0.05, z], [-beamLengthM / 2, y + 0.05, z]]} color="#39d3ff" lineWidth={1.5} />
      <Line points={[[beamLengthM / 2, y - 0.05, z], [beamLengthM / 2, y + 0.05, z]]} color="#39d3ff" lineWidth={1.5} />
      <Text position={[0, y - 0.08, z]} fontSize={0.06} color="#39d3ff" anchorX="center" anchorY="middle">
        L = 6000 mm
      </Text>
    </group>
  );
}

function ReinforcedBeamModel() {
  const exploded = useModelStore((state) => state.exploded) / 100;

  return (
    <group>
      <SelectableGroup objectId="beam-b1">
        <AnimatedGroup target={new THREE.Vector3(0, exploded * 0.16, 0)}>
          <BeamConcreteBody />
          <BeamCoverIndicator />
        </AnimatedGroup>
      </SelectableGroup>
      <BeamReinforcementCage />
      <BeamSupportsAndLoads />
      <BeamDimensionOverlay />
    </group>
  );
}

function SlabConcreteBody() {
  const opacity = useConcreteOpacity();
  const { selected, hovered } = useObjectVisualState("slab-concrete");
  return (
    <SelectableGroup objectId="slab-concrete">
      <mesh castShadow receiveShadow>
        <boxGeometry args={[slabLengthM, slabThicknessM, slabWidthM]} />
        <meshPhysicalMaterial
          color={selected || hovered ? "#b5d6df" : "#7f8b93"}
          transparent
          opacity={opacity}
          roughness={0.84}
          depthWrite={opacity > 0.2}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[slabLengthM + 0.006, slabThicknessM + 0.006, slabWidthM + 0.006]} />
        <meshBasicMaterial color={selected || hovered ? "#39d3ff" : "#d0d8df"} wireframe transparent opacity={selected || hovered ? 0.36 : 0.1} />
      </mesh>
    </SelectableGroup>
  );
}

function SlabReinforcement() {
  const exploded = useModelStore((state) => state.exploded) / 100;
  const bottomY = -slabThicknessM / 2 + slabCoverM + 0.006;
  const topY = slabThicknessM / 2 - slabCoverM - 0.005;
  const mainZ = useMemo(() => Array.from({ length: 17 }, (_, index) => -slabWidthM / 2 + 0.25 + index * 0.19), []);
  const distX = useMemo(() => Array.from({ length: 20 }, (_, index) => -slabLengthM / 2 + 0.25 + index * 0.26), []);
  const topStripX = [-slabLengthM / 2 + 0.5, -slabLengthM / 2 + 0.75, slabLengthM / 2 - 0.75, slabLengthM / 2 - 0.5];

  return (
    <>
      <SelectableGroup objectId="slab-bottom-main">
        <AnimatedGroup target={new THREE.Vector3(0, -exploded * 0.2, 0)}>
          {mainZ.map((z) => (
            <RoundBar key={z.toFixed(2)} id="slab-bottom-main" radius={0.005} length={slabLengthM - 0.35} position={[0, bottomY, z]} axis="x" />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
      <SelectableGroup objectId="slab-distribution">
        <AnimatedGroup target={new THREE.Vector3(0, -exploded * 0.28, exploded * 0.22)}>
          {distX.map((x) => (
            <RoundBar
              key={x.toFixed(2)}
              id="slab-distribution"
              radius={0.004}
              length={slabWidthM - 0.35}
              position={[x, bottomY + 0.018, 0]}
              axis="z"
              baseColor="#f5c542"
            />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
      <SelectableGroup objectId="slab-top-bars">
        <AnimatedGroup target={new THREE.Vector3(0, exploded * 0.22, 0)}>
          {topStripX.map((x) => (
            <RoundBar key={x.toFixed(2)} id="slab-top-bars" radius={0.005} length={slabWidthM - 0.5} position={[x, topY, 0]} axis="z" baseColor="#ff8a50" />
          ))}
        </AnimatedGroup>
      </SelectableGroup>
    </>
  );
}

function SlabPunchingZone() {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const visible = selectedObjectId === "slab-punching-zone";
  const y = slabThicknessM / 2 + 0.02;
  return (
    <SelectableGroup objectId="slab-punching-zone">
      <Line
        points={[
          [-0.55, y, -0.55],
          [0.55, y, -0.55],
          [0.55, y, 0.55],
          [-0.55, y, 0.55],
          [-0.55, y, -0.55],
        ]}
        color={visible ? "#39d3ff" : "#73e8ff"}
        lineWidth={visible ? 4 : 2}
      />
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[columnSizeM, 0.44, columnSizeM]} />
        <meshStandardMaterial color="#44515f" roughness={0.78} />
      </mesh>
      {visible && (
        <Html position={[0.7, y + 0.06, 0.58]} center>
          <div className="model-tooltip">Chu vi kiểm tra chọc thủng quanh cột</div>
        </Html>
      )}
    </SelectableGroup>
  );
}

function SlabAreaLoads() {
  const loadFactor = useModelStore((state) => state.loadFactor);
  const arrowHeight = 0.18 + (loadFactor / 100) * 0.22;
  const positions = useMemo(() => {
    const points: [number, number][] = [];
    for (let ix = 0; ix < 5; ix += 1) {
      for (let iz = 0; iz < 3; iz += 1) {
        points.push([-slabLengthM / 2 + 0.7 + ix * 1, -slabWidthM / 2 + 0.7 + iz * 1]);
      }
    }
    return points;
  }, []);

  return (
    <SelectableGroup objectId="slab-load">
      {positions.map(([x, z]) => (
        <group key={`${x}-${z}`} position={[x, slabThicknessM / 2 + 0.42, z]}>
          <mesh position={[0, -arrowHeight / 2, 0]}>
            <cylinderGeometry args={[0.01, 0.01, arrowHeight, 10]} />
            <meshStandardMaterial color="#ef4444" emissive="#3a0505" />
          </mesh>
          <mesh position={[0, -arrowHeight - 0.04, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.035, 0.08, 16]} />
            <meshStandardMaterial color="#ef4444" emissive="#3a0505" />
          </mesh>
        </group>
      ))}
    </SelectableGroup>
  );
}

function SlabDimensionOverlay() {
  const showDimensions = useModelStore((state) => state.showDimensions);
  if (!showDimensions) return null;
  const y = -slabThicknessM / 2 - 0.18;
  const z = slabWidthM / 2 + 0.22;
  return (
    <group>
      <Line points={[[-slabLengthM / 2, y, z], [slabLengthM / 2, y, z]]} color="#39d3ff" lineWidth={1.5} />
      <Text position={[0, y - 0.07, z]} fontSize={0.07} color="#39d3ff" anchorX="center" anchorY="middle">
        5400 x 3600 x 160 mm
      </Text>
    </group>
  );
}

function ReinforcedSlabModel() {
  const exploded = useModelStore((state) => state.exploded) / 100;
  return (
    <group>
      <SelectableGroup objectId="slab-s1">
        <AnimatedGroup target={new THREE.Vector3(0, exploded * 0.08, 0)}>
          <SlabConcreteBody />
        </AnimatedGroup>
      </SelectableGroup>
      <SlabReinforcement />
      <SlabPunchingZone />
      <SlabAreaLoads />
      <SlabDimensionOverlay />
    </group>
  );
}

function ColumnConcreteBody() {
  const opacity = useConcreteOpacity();
  const { selected, hovered } = useObjectVisualState("column-concrete");
  return (
    <SelectableGroup objectId="column-concrete">
      <mesh position={[0, columnHeightM / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[columnSizeM, columnHeightM, columnSizeM]} />
        <meshPhysicalMaterial
          color={selected || hovered ? "#b5d6df" : "#8b949e"}
          transparent
          opacity={opacity}
          roughness={0.84}
          depthWrite={opacity > 0.2}
        />
      </mesh>
      <mesh position={[0, columnHeightM / 2, 0]}>
        <boxGeometry args={[columnSizeM + 0.006, columnHeightM + 0.006, columnSizeM + 0.006]} />
        <meshBasicMaterial color={selected || hovered ? "#39d3ff" : "#d0d8df"} wireframe transparent opacity={selected || hovered ? 0.38 : 0.12} />
      </mesh>
    </SelectableGroup>
  );
}

function ColumnTies() {
  const yPositions = useMemo(() => Array.from({ length: 18 }, (_, index) => 0.22 + index * 0.165), []);
  const radius = 0.004;
  const half = columnSizeM / 2 - 0.032;

  return (
    <SelectableGroup objectId="column-ties">
      {yPositions.map((y) => (
        <group key={y.toFixed(2)}>
          <RoundBar id="column-ties" radius={radius} length={half * 2} position={[0, y, -half]} axis="x" baseColor="#f5c542" />
          <RoundBar id="column-ties" radius={radius} length={half * 2} position={[0, y, half]} axis="x" baseColor="#f5c542" />
          <RoundBar id="column-ties" radius={radius} length={half * 2} position={[-half, y, 0]} axis="z" baseColor="#f5c542" />
          <RoundBar id="column-ties" radius={radius} length={half * 2} position={[half, y, 0]} axis="z" baseColor="#f5c542" />
        </group>
      ))}
    </SelectableGroup>
  );
}

function ColumnLongitudinalBars() {
  const exploded = useModelStore((state) => state.exploded) / 100;
  const half = columnSizeM / 2 - 0.045;
  const positions: [number, number][] = [
    [-half, -half],
    [0, -half],
    [half, -half],
    [-half, 0],
    [half, 0],
    [-half, half],
    [0, half],
    [half, half],
  ];

  return (
    <SelectableGroup objectId="column-longitudinal">
      <AnimatedGroup target={new THREE.Vector3(exploded * 0.14, 0, exploded * 0.14)}>
        {positions.map(([x, z]) => (
          <RoundBar
            key={`${x}-${z}`}
            id="column-longitudinal"
            radius={0.009}
            length={columnHeightM - 0.16}
            position={[x, columnHeightM / 2, z]}
            axis="y"
          />
        ))}
      </AnimatedGroup>
    </SelectableGroup>
  );
}

function ColumnLoadsAndNode() {
  const loadFactor = useModelStore((state) => state.loadFactor);
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const arrowHeight = 0.42 + (loadFactor / 100) * 0.26;
  const nodeVisible = selectedObjectId === "column-node-zone";

  return (
    <>
      <SelectableGroup objectId="column-axial-load">
        <group position={[0, columnHeightM + 0.62, 0]}>
          <mesh position={[0, -arrowHeight / 2, 0]}>
            <cylinderGeometry args={[0.018, 0.018, arrowHeight, 14]} />
            <meshStandardMaterial color="#ef4444" emissive="#3a0505" />
          </mesh>
          <mesh position={[0, -arrowHeight - 0.06, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.07, 0.15, 18]} />
            <meshStandardMaterial color="#ef4444" emissive="#3a0505" />
          </mesh>
          <Text position={[0.26, -0.18, 0]} fontSize={0.08} color="#ef4444" anchorX="left" anchorY="middle">
            N + M
          </Text>
        </group>
      </SelectableGroup>
      <SelectableGroup objectId="column-node-zone">
        <mesh position={[0, columnHeightM - 0.3, 0]}>
          <boxGeometry args={[0.72, 0.56, 0.72]} />
          <meshBasicMaterial color="#39d3ff" wireframe transparent opacity={nodeVisible ? 0.65 : 0.18} />
        </mesh>
      </SelectableGroup>
      <mesh position={[0, -0.055, 0]} receiveShadow>
        <boxGeometry args={[0.95, 0.1, 0.95]} />
        <meshStandardMaterial color="#2b343d" roughness={0.82} />
      </mesh>
    </>
  );
}

function ColumnDimensionOverlay() {
  const showDimensions = useModelStore((state) => state.showDimensions);
  if (!showDimensions) return null;
  const x = -0.52;
  return (
    <group>
      <Line points={[[x, 0, 0.42], [x, columnHeightM, 0.42]]} color="#39d3ff" lineWidth={1.5} />
      <Text position={[x - 0.08, columnHeightM / 2, 0.42]} rotation={[0, 0, Math.PI / 2]} fontSize={0.07} color="#39d3ff" anchorX="center" anchorY="middle">
        H = 3200 mm
      </Text>
    </group>
  );
}

function ReinforcedColumnModel() {
  return (
    <group>
      <SelectableGroup objectId="column-c1">
        <ColumnConcreteBody />
      </SelectableGroup>
      <ColumnLongitudinalBars />
      <ColumnTies />
      <ColumnLoadsAndNode />
      <ColumnDimensionOverlay />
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
        <span>{String(object.metadata["Vai trò"] ?? object.metadata["Đọc thực tế"] ?? object.metadata["Ghi chú"] ?? "Đối tượng mô hình")}</span>
      </div>
    </Html>
  );
}

export function ReinforcedConcreteBeam3D() {
  const activeModelId = useModelStore((state) => state.activeModelId);

  return (
    <group>
      {activeModelId === "beam" && <ReinforcedBeamModel />}
      {activeModelId === "slab" && <ReinforcedSlabModel />}
      {activeModelId === "column" && <ReinforcedColumnModel />}
      <HoverTooltip />
    </group>
  );
}
