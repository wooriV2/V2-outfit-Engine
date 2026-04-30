import type { BaseAxisId } from "../engine_v2/types";

type Props = {
  selectedBaseAxisId: BaseAxisId;
  onSelectBaseAxis: (baseAxisId: BaseAxisId) => void;
};

const BASE_AXIS_OPTIONS: { id: BaseAxisId; label: string }[] = [
  { id: "LATEX_SURFACE", label: "LATEX" },
  { id: "COATED_SURFACE", label: "COATED" },
  { id: "METALLIC_SURFACE", label: "METALLIC" },
  { id: "WET_SURFACE", label: "WET" },
  { id: "FABRIC_TENSION", label: "FABRIC" },
  { id: "VOID_SURFACE", label: "VOID" },
  { id: "FLOW_SURFACE", label: "FLOW" },
];

export default function BaseAxisPanel({
  selectedBaseAxisId,
  onSelectBaseAxis,
}: Props) {
  return (
    <div className="engine-card-sub">
      <div className="engine-card-sub-title">BASEAXIS</div>

      <div className="chip-grid">
        {BASE_AXIS_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`chip ${
              selectedBaseAxisId === option.id ? "active" : ""
            }`}
            onClick={() => onSelectBaseAxis(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
