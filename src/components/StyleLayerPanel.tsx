import { styleLayers } from "../engine_v2/styleLayers";
import type { StyleLayerId } from "../engine_v2/types";

type Props = {
  selectedStyleLayerId: StyleLayerId | null;
  onSelectStyleLayer: (id: StyleLayerId | null) => void;
};

export default function StyleLayerPanel({
  selectedStyleLayerId,
  onSelectStyleLayer,
}: Props) {
  const options = Object.values(styleLayers);

  return (
    <div>
      <h3>Style Layer</h3>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => onSelectStyleLayer(null)}
          className={`chip ${selectedStyleLayerId === null ? "active" : ""}`}
        >
          NONE
        </button>

        {options.map((option) => {
          const isActive = selectedStyleLayerId === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectStyleLayer(option.id)}
              className={`chip ${isActive ? "active" : ""}`}
              title={option.description}
            >
              {option.label ?? option.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}
