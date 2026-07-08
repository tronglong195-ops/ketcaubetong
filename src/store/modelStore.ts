import { create } from "zustand";
import type { StructuralModelId } from "../data/models/beamModel";
import type { Vector3Tuple } from "../types/engineering";

export type ViewMode = "normal" | "xray" | "reinforcement";
export type QualityTier = "high" | "medium" | "low";

interface ModelState {
  activeModelId: StructuralModelId;
  selectedObjectId: string;
  hoveredObjectId: string | null;
  viewMode: ViewMode;
  exploded: number;
  loadFactor: number;
  sectionCutMm: number;
  showGrid: boolean;
  showAxis: boolean;
  showDimensions: boolean;
  isFullscreenLab: boolean;
  focusPoint: Vector3Tuple;
  qualityTier: QualityTier;
  setActiveModel: (id: StructuralModelId) => void;
  setSelectedObject: (id: string, focusPoint?: Vector3Tuple) => void;
  setHoveredObject: (id: string | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setExploded: (value: number) => void;
  setLoadFactor: (value: number) => void;
  setSectionCutMm: (value: number) => void;
  toggleGrid: () => void;
  toggleAxis: () => void;
  toggleDimensions: () => void;
  setFullscreenLab: (open: boolean) => void;
  setQualityTier: (tier: QualityTier) => void;
  resetModel: () => void;
}

const initialFocus: Vector3Tuple = [0, 0, 0];
const defaultObjectByModel: Record<StructuralModelId, string> = {
  beam: "beam-b1",
  slab: "slab-s1",
  column: "column-c1",
};

const defaultFocusByModel: Record<StructuralModelId, Vector3Tuple> = {
  beam: [0, 0, 0],
  slab: [0, 0, 0],
  column: [0, 1.55, 0],
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export const useModelStore = create<ModelState>((set) => ({
  activeModelId: "beam",
  selectedObjectId: "beam-b1",
  hoveredObjectId: null,
  viewMode: "normal",
  exploded: 0,
  loadFactor: 35,
  sectionCutMm: 6000,
  showGrid: true,
  showAxis: true,
  showDimensions: true,
  isFullscreenLab: false,
  focusPoint: initialFocus,
  qualityTier: "high",
  setActiveModel: (id) =>
    set({
      activeModelId: id,
      selectedObjectId: defaultObjectByModel[id],
      hoveredObjectId: null,
      focusPoint: defaultFocusByModel[id],
      exploded: 0,
      sectionCutMm: id === "column" ? 3200 : id === "slab" ? 5400 : 6000,
    }),
  setSelectedObject: (id, focusPoint = initialFocus) => set({ selectedObjectId: id, focusPoint }),
  setHoveredObject: (id) => set({ hoveredObjectId: id }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setExploded: (value) => set({ exploded: clamp(value, 0, 100) }),
  setLoadFactor: (value) => set({ loadFactor: clamp(value, 0, 100) }),
  setSectionCutMm: (value) => set({ sectionCutMm: clamp(value, 0, 6000) }),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  toggleAxis: () => set((state) => ({ showAxis: !state.showAxis })),
  toggleDimensions: () => set((state) => ({ showDimensions: !state.showDimensions })),
  setFullscreenLab: (open) => set({ isFullscreenLab: open }),
  setQualityTier: (tier) => set({ qualityTier: tier }),
  resetModel: () =>
    set((state) => ({
      selectedObjectId: defaultObjectByModel[state.activeModelId],
      hoveredObjectId: null,
      viewMode: "normal",
      exploded: 0,
      loadFactor: 35,
      sectionCutMm: state.activeModelId === "column" ? 3200 : state.activeModelId === "slab" ? 5400 : 6000,
      focusPoint: defaultFocusByModel[state.activeModelId],
    })),
}));
