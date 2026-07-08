import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { findStructuralObject } from "../../data/models/beamModel";
import { useModelStore } from "../../store/modelStore";

export function MobilePropertiesSheet() {
  const [expanded, setExpanded] = useState(false);
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const object = findStructuralObject(selectedObjectId);
  if (!object) return null;

  return (
    <aside className={expanded ? "mobile-property-sheet expanded" : "mobile-property-sheet"} aria-label="Mobile selected object">
      <button type="button" onClick={() => setExpanded((value) => !value)} aria-label="Mở rộng properties">
        <ChevronUp size={18} />
      </button>
      <div>
        <span className="section-kicker">Selected Object</span>
        <h2>{object.name}</h2>
      </div>
      <dl>
        {Object.entries(object.metadata)
          .slice(0, expanded ? undefined : 3)
          .map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
      <div className="mobile-sheet-actions">
        <button type="button">View Details</button>
        <button type="button">Isolate</button>
        <button type="button">Focus</button>
      </div>
    </aside>
  );
}
