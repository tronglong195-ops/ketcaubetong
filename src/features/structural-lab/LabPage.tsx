import { AlertTriangle, CheckCircle2, ClipboardList, X } from "lucide-react";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { InternalForceChart } from "../../components/charts/InternalForceChart";
import { LabTimeline } from "../../components/engineering/LabTimeline";
import { LabToolbar } from "../../components/engineering/LabToolbar";
import { MobilePropertiesSheet } from "../../components/engineering/MobilePropertiesSheet";
import { ModelTree } from "../../components/engineering/ModelTree";
import { PropertiesPanel } from "../../components/engineering/PropertiesPanel";
import { Metric } from "../../components/ui/Metric";
import {
  getStructuralModel,
  parseStructuralModelId,
  structuralModels,
  type StructuralModelId,
} from "../../data/models/beamModel";
import { useModelStore } from "../../store/modelStore";
import { StructuralLabScene } from "../../three/scenes/StructuralLabScene";
import { calculateBeamResponse } from "../../utils/beamCalculations";

export function LabPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const modelParam = searchParams.get("model");
  const requestedModelId = parseStructuralModelId(modelParam);
  const activeModelId = useModelStore((state) => state.activeModelId);
  const setActiveModel = useModelStore((state) => state.setActiveModel);
  const loadFactor = useModelStore((state) => state.loadFactor);
  const isFullscreenLab = useModelStore((state) => state.isFullscreenLab);
  const setFullscreenLab = useModelStore((state) => state.setFullscreenLab);
  const model = getStructuralModel(activeModelId);
  const response = calculateBeamResponse({
    spanM: 6,
    distributedLoadKnM: 4 + loadFactor * 0.36,
    widthMm: 250,
    heightMm: 500,
    concreteElasticModulusMpa: 30000,
  });

  useEffect(() => {
    if (requestedModelId !== activeModelId) {
      setActiveModel(requestedModelId);
    }
  }, [activeModelId, requestedModelId, setActiveModel]);

  function handleModelChange(id: StructuralModelId) {
    setActiveModel(id);
    const next = new URLSearchParams(searchParams);
    if (id === "beam") {
      next.delete("model");
    } else {
      next.set("model", id);
    }
    setSearchParams(next);
  }

  const viewerMetrics =
    activeModelId === "beam"
      ? [
          { label: "Load q", value: `${(4 + loadFactor * 0.36).toFixed(1)} kN/m`, tone: "red" as const },
          { label: "Qmax", value: `${response.shearMaxKn} kN`, tone: "neutral" as const },
          { label: "Mmax", value: `${response.momentMaxKnM} kNm`, tone: "cyan" as const },
        ]
      : model.metrics;

  return (
    <section className={isFullscreenLab ? "lab-page fullscreen" : "page lab-page"}>
      <div className="lab-header">
        <div>
          <span className="section-kicker">Structural 3D Lab</span>
          <h1>{model.title}</h1>
          <p>{model.subtitle}</p>
        </div>
        <div className="model-switcher" role="group" aria-label="Chọn cấu kiện">
          {structuralModels.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeModelId === item.id ? "active" : ""}
              onClick={() => handleModelChange(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="lab-warning">
          <AlertTriangle size={18} />
          <span>Visualization giáo dục, không phải mô phỏng phần tử hữu hạn hay hồ sơ thiết kế hoàn chỉnh.</span>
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
            {viewerMetrics.map((metric) => (
              <Metric key={metric.label} label={metric.label} value={metric.value} tone={metric.tone} />
            ))}
          </div>
        </section>
        <PropertiesPanel />
        <LabTimeline />
      </div>
      <MobilePropertiesSheet />

      <div className="lab-secondary">
        <section className="technical-panel practice-reference">
          <div>
            <span className="section-kicker">Ví dụ thực tế</span>
            <h2>{model.scenario}</h2>
            <p>{model.visualNote}</p>
          </div>
          <div className="case-facts">
            <div>
              <span>Kích thước</span>
              <strong>{model.dimensions}</strong>
            </div>
            <div>
              <span>Vật liệu</span>
              <strong>{model.material}</strong>
            </div>
            <div>
              <span>Cốt thép</span>
              <strong>{model.reinforcement}</strong>
            </div>
            <div>
              <span>Tải trọng</span>
              <strong>{model.loads}</strong>
            </div>
          </div>
        </section>

        <section className="technical-panel standard-check-panel">
          <div className="panel-title-row">
            <div>
              <span className="section-kicker">Đối chiếu tiêu chuẩn</span>
              <h2>Checklist trước khi coi ví dụ là phương án thiết kế</h2>
            </div>
            <ClipboardList size={22} />
          </div>
          <div className="standard-check-grid">
            {model.checkpoints.map((checkpoint) => (
              <article key={checkpoint.title}>
                <CheckCircle2 size={18} />
                <h3>{checkpoint.title}</h3>
                <p>{checkpoint.standardBasis}</p>
                <small>{checkpoint.fieldNote}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="technical-panel chart-panel">
          <span className="section-kicker">{activeModelId === "beam" ? "Q / M / Deflection" : "Beam reference chart"}</span>
          <InternalForceChart data={response.diagram} compact />
        </section>
      </div>
    </section>
  );
}
