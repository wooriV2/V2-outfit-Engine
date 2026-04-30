import type { ForceLayerId } from "../engine_v2/types";

type Props = {
  selectedForceLayerId: ForceLayerId | null;
  onSelectForceLayer: (id: ForceLayerId | null) => void;
};

const FORCE_LAYER_OPTIONS: { id: ForceLayerId | null; label: string }[] = [
  { id: null, label: "NONE" },
];

export default function ForceLayerPanel({
  selectedForceLayerId,
  onSelectForceLayer,
}: Props) {
  return (
    <div>
      <h3>Force Layer</h3>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {FORCE_LAYER_OPTIONS.map((option) => (
          <button
            key={option.label}
            onClick={() => onSelectForceLayer(option.id)}
            style={{
              padding: "8px 12px",
              border:
                selectedForceLayerId === option.id
                  ? "2px solid #ffffff"
                  : "1px solid #555",
              background: selectedForceLayerId === option.id ? "#333" : "#111",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
