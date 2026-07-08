import { AlertTriangle, X } from "lucide-react";
import { InternalForceChart } from "../../components/charts/InternalForceChart";
import { LabTimeline } from "../../components/engineering/LabTimeline";
import { LabToolbar } from "../../components/engineering/LabToolbar";
import { MobilePropertiesSheet } from "../../components/engineering/MobilePropertiesSheet";
import { ModelTree } from "../../components/engineering/ModelTree";
import { PropertiesPanel } from "../../components/engineering/PropertiesPanel";
import { Metric } from "../../components/ui/Metric";
import { useModelStore } from "../../store/modelStore";
import { StructuralLabScene } from "../../three/scenes/StructuralLabScene";
import { calculateBeamResponse } from "../../utils/beamCalculations";

export function LabPage() {
  const loadFactor = useModelStore((state) => state.loadFactor);
  const isFullscreenLab = useModelStore((state) => state.isFullscreenLab);
  const setFullscreenLab = useModelStore((state) => state.setFullscreenLab);
  const response = calculateBeamResponse({
    spanM: 6,
    distributedLoadKnM: 4 + loadFactor * 0.36,
    widthMm: 250,
    heightMm: 500,
    concreteElasticModulusMpa: 30000,
  });

  return (
    <section className={isFullscreenLab ? "lab-page fullscreen" : "page lab-page"}>
      <div className="lab-header">
        <div>
          <span className="section-kicker">Structural 3D Lab</span>
          <h1>RC Beam B1 - Concrete, Rebar, Load, Section Cut</h1>
        </div>
        <div className="lab-warning">
          <AlertTriangle size={18} />
          <span>Visualization giáo dục, không phải mô phỏng phần tử hữu hạn chính xác.</span>
        </div>
        {isFullscreenLab && (
          <button className="icon-button fullscreen-close" type="button" onClick={() => setFullscreenLab(false)} aria-label="Đóng fullscreen">
            <X size={20} />
          </button>
        )}
      </div>

      <div className="lab-shell">
        <ModelTree />
        <section className="lab-viewer technical-panel">
          <LabToolbar />
          <StructuralLabScene />
          <div className="viewer-readout">
            <Metric label="Load q" value={`${4 + loadFactor * 0.36} kN/m`} tone="red" />
            <Metric label="Qmax" value={`${response.shearMaxKn} kN`} />
            <Metric label="Mmax" value={`${response.momentMaxKnM} kNm`} tone="cyan" />
          </div>
        </section>
        <PropertiesPanel />
        <LabTimeline />
      </div>
      <MobilePropertiesSheet />

      <div className="lab-secondary">
        <section className="technical-panel chart-panel">
          <span className="section-kicker">Q / M / Deflection</span>
          <InternalForceChart data={response.diagram} compact />
        </section>
      </div>
    </section>
  );
}
