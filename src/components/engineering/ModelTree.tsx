import { ChevronDown, Eye, Focus } from "lucide-react";
import { getObjectsForModel, getStructuralModel } from "../../data/models/beamModel";
import { useModelStore } from "../../store/modelStore";

export function ModelTree() {
  const activeModelId = useModelStore((state) => state.activeModelId);
  const selectedObjectId = useModelStore((state) => state.selectedObjectId);
  const setSelectedObject = useModelStore((state) => state.setSelectedObject);
  const model = getStructuralModel(activeModelId);
  const objects = getObjectsForModel(activeModelId);
  const root = objects.find((object) => object.id === model.rootId);
  const children = objects.filter((object) => object.parentId === model.rootId);

  return (
    <aside className="lab-panel model-tree-panel" aria-label="Model Tree">
      <div className="panel-title-row">
        <span className="section-kicker">Model Tree</span>
        <button className="icon-button small" type="button" aria-label="Focus selected">
          <Focus size={15} />
        </button>
      </div>
      <div className="tree-root">
        {root && (
          <button
            className={selectedObjectId === root.id ? "tree-item active" : "tree-item"}
            type="button"
            onClick={() => setSelectedObject(root.id, root.focusPoint)}
          >
            <ChevronDown size={16} />
            <span>{root.name}</span>
            <Eye size={15} />
          </button>
        )}
        <div className="tree-children">
          {children.map((object) => (
            <button
              key={object.id}
              className={selectedObjectId === object.id ? "tree-item active" : "tree-item"}
              type="button"
              onClick={() => setSelectedObject(object.id, object.focusPoint)}
            >
              <span className="tree-dot" style={{ background: object.color }} />
              <span>{object.name}</span>
              <Eye size={15} />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
