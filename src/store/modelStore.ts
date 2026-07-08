import { create } from "zustand";
import type { Vector3Tuple } from "../types/engineering";

export type ViewMode = "normal" | "xray" | "reinforcement";
export type QualityTier = "high" | "medium" | "low";

interface ModelState {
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export const useModelStore = create<ModelState>((set) => ({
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
    set({
      selectedObjectId: "beam-b1",
      hoveredObjectId: null,
      viewMode: "normal",
      exploded: 0,
      loadFactor: 35,
      sectionCutMm: 6000,
      focusPoint: initialFocus,
    }),
}));
