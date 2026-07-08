import {
  Camera,
  Grid3X3,
  Layers3,
  Maximize2,
  Minimize2,
  RotateCcw,
  Ruler,
  ScanLine,
  Settings2,
} from "lucide-react";
import { useModelStore, type ViewMode } from "../../store/modelStore";

const modes: { id: ViewMode; label: string }[] = [
  { id: "normal", label: "Normal" },
  { id: "xray", label: "X-Ray" },
  { id: "reinforcement", label: "Rebar" },
];

export function LabToolbar() {
  const activeModelId = useModelStore((state) => state.activeModelId);
  const viewMode = useModelStore((state) => state.viewMode);
  const setViewMode = useModelStore((state) => state.setViewMode);
  const resetModel = useModelStore((state) => state.resetModel);
  const toggleGrid = useModelStore((state) => state.toggleGrid);
  const toggleDimensions = useModelStore((state) => state.toggleDimensions);
  const exploded = useModelStore((state) => state.exploded);
  const setExploded = useModelStore((state) => state.setExploded);
  const sectionCutMm = useModelStore((state) => state.sectionCutMm);
  const setSectionCutMm = useModelStore((state) => state.setSectionCutMm);
  const isFullscreenLab = useModelStore((state) => state.isFullscreenLab);
  const setFullscreenLab = useModelStore((state) => state.setFullscreenLab);
  const sectionLimit = activeModelId === "column" ? 3200 : activeModelId === "slab" ? 5400 : 6000;

  return (
    <div className="lab-toolbar" aria-label="Viewport tools">
      <div className="segmented-control" role="group" aria-label="Chế độ hiển thị">
        {modes.map((mode) => (
          <button
            key={mode.id}
            type="button"
            className={viewMode === mode.id ? "active" : ""}
            onClick={() => setViewMode(mode.id)}
          >
            {mode.label}
          </button>
        ))}
      </div>
      <div className="tool-group">
        <button type="button" title="Reset camera/model" onClick={resetModel} aria-label="Reset camera/model">
          <RotateCcw size={17} />
        </button>
        <button type="button" title="Grid" onClick={toggleGrid} aria-label="Bật tắt grid">
          <Grid3X3 size={17} />
        </button>
        <button type="button" title="Dimensions" onClick={toggleDimensions} aria-label="Bật tắt kích thước">
          <Ruler size={17} />
        </button>
        <button
          type="button"
          title="Section Cut"
          onClick={() => setSectionCutMm(sectionCutMm >= sectionLimit ? Math.round(sectionLimit * 0.58) : sectionLimit)}
          aria-label="Section Cut"
        >
          <ScanLine size={17} />
        </button>
        <button
          type="button"
          title="Exploded View"
          onClick={() => setExploded(exploded > 0 ? 0 : 70)}
          aria-label="Exploded View"
        >
          <Layers3 size={17} />
        </button>
        <button type="button" title="Screenshot" aria-label="Screenshot">
          <Camera size={17} />
        </button>
        <button type="button" title="Adaptive quality" aria-label="Adaptive quality">
          <Settings2 size={17} />
        </button>
        <button
          type="button"
          title={isFullscreenLab ? "Exit fullscreen lab" : "Fullscreen lab"}
          onClick={() => setFullscreenLab(!isFullscreenLab)}
          aria-label={isFullscreenLab ? "Thoát fullscreen lab" : "Mở fullscreen lab"}
        >
          {isFullscreenLab ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
      </div>
    </div>
  );
}
