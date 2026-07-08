import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { findStructuralObject } from "../../data/models/beamModel";
import { getStandardReference } from "../../data/standards/tcvn5574";
import { useModelStore } from "../../store/modelStore";

export function PropertiesPanel() {
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const object = findStructuralObject(selectedObjectId);
  const standardKey = object?.metadata["Cơ sở"];
  const reference = typeof standardKey === "string" ? getStandardReference(standardKey) : undefined;

  if (!object) {
    return (
      <aside className="lab-panel properties-panel">
        <span className="section-kicker">Properties</span>
        <p>Chọn một cấu kiện trên mô hình để xem metadata và điểm cần đối chiếu tiêu chuẩn.</p>
      </aside>
    );
  }

  return (
    <aside className="lab-panel properties-panel" aria-label="Properties">
      <span className="section-kicker">Selected Object</span>
      <h2>{object.name}</h2>
      <p className="object-type">{object.type}</p>
      <dl className="property-list">
        {Object.entries(object.metadata).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="standard-status">
        {reference ? (
          <>
            {reference.verificationStatus === "verified" ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
            <div>
              <strong>{reference.standard}</strong>
              <span>{reference.topic}</span>
              <small>{reference.note}</small>
            </div>
          </>
        ) : (
          <>
            <AlertTriangle size={18} />
            <div>
              <strong>Dữ liệu minh họa</strong>
              <span>Không phải kết quả thiết kế kỹ thuật.</span>
            </div>
          </>
        )}
      </div>
      <div className="panel-actions">
        <button type="button">Chi tiết</button>
        <button type="button">Cô lập</button>
        <button type="button">Focus</button>
      </div>
    </aside>
  );
}
