import type { IntensityId } from "../engine_v2/types";

type Props = {
  selectedIntensityId: IntensityId;
  onSelectIntensity: (id: IntensityId) => void;
};

const OPTIONS: { id: IntensityId; label: string }[] = [
  { id: "LOW", label: "LOW" },
  { id: "MID", label: "MID" },
  { id: "HIGH", label: "HIGH" },
  { id: "EXTREME", label: "EXTREME" },
];

export default function IntensityPanel({
  selectedIntensityId,
  onSelectIntensity,
}: Props) {
  return (
    <div>
      <h3>Intensity</h3>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelectIntensity(option.id)}
            style={{
              padding: "8px 12px",
              border:
                selectedIntensityId === option.id
                  ? "2px solid #ffffff"
                  : "1px solid #555",
              background: selectedIntensityId === option.id ? "#333" : "#111",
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
