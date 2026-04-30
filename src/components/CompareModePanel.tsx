import React from "react";

export type CompareMode = "V1" | "V2" | "LIGHT" | "COMPARE";

type Props = {
  mode: CompareMode;
  onChangeMode: (mode: CompareMode) => void;
};

export default function CompareModePanel({ mode, onChangeMode }: Props) {
  return (
    <div className="engine-card">
      <div className="engine-card-title">COMPARE MODE</div>

      <div className="chip-grid">
        <button
          type="button"
          className={`chip ${mode === "V1" ? "active" : ""}`}
          onClick={() => onChangeMode("V1")}
        >
          V1 only
        </button>

        <button
          type="button"
          className={`chip ${mode === "V2" ? "active" : ""}`}
          onClick={() => onChangeMode("V2")}
        >
          V2 only
        </button>

        <button
          type="button"
          className={`chip ${mode === "LIGHT" ? "active" : ""}`}
          onClick={() => onChangeMode("LIGHT")}
        >
          Light only
        </button>

        <button
          type="button"
          className={`chip ${mode === "COMPARE" ? "active" : ""}`}
          onClick={() => onChangeMode("COMPARE")}
        >
          Compare
        </button>
      </div>
    </div>
  );
}
