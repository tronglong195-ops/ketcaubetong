import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useModelStore } from "../../store/modelStore";

export function LabTimeline() {
  const [playing, setPlaying] = useState(false);
  const activeModelId = useModelStore((state) => state.activeModelId);
  const loadFactor = useModelStore((state) => state.loadFactor);
  const exploded = useModelStore((state) => state.exploded);
  const sectionCutMm = useModelStore((state) => state.sectionCutMm);
  const setLoadFactor = useModelStore((state) => state.setLoadFactor);
  const setExploded = useModelStore((state) => state.setExploded);
  const setSectionCutMm = useModelStore((state) => state.setSectionCutMm);
  const resetModel = useModelStore((state) => state.resetModel);
  const sectionLimit = activeModelId === "column" ? 3200 : activeModelId === "slab" ? 5400 : 6000;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setLoadFactor((loadFactor + 5) % 105);
    }, 520);
    return () => window.clearInterval(timer);
  }, [loadFactor, playing, setLoadFactor]);

  return (
    <footer className="lab-timeline" aria-label="Animation Timeline">
      <div className="timeline-player">
        <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause" : "Play"}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button type="button" onClick={resetModel} aria-label="Replay">
          <RotateCcw size={17} />
        </button>
        <span>{playing ? "Load animation" : "Ready"}</span>
      </div>
      <label>
        <span>Load</span>
        <input type="range" min="0" max="100" value={loadFactor} onChange={(event) => setLoadFactor(Number(event.target.value))} />
        <strong>{loadFactor}%</strong>
      </label>
      <label>
        <span>Exploded</span>
        <input type="range" min="0" max="100" value={exploded} onChange={(event) => setExploded(Number(event.target.value))} />
        <strong>{exploded}%</strong>
      </label>
      <label>
        <span>Section X</span>
        <input
          type="range"
          min="0"
          max={sectionLimit}
          step="50"
          value={sectionCutMm}
          onChange={(event) => setSectionCutMm(Number(event.target.value))}
        />
        <strong>{sectionCutMm} mm</strong>
      </label>
    </footer>
  );
}
