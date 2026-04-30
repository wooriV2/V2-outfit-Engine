import React from "react";

type VariationValue = "normal" | "high" | "highest";

type ToolbarProps = {
  onPrevLook: () => void;
  onNextLook: () => void;

  onSetVariationNormal: () => void;
  onSetVariationHigh: () => void;
  onSetVariationHighest: () => void;

  currentVariation?: VariationValue | null;

  onResetOverride: () => void;
  onResetAll: () => void;
};

function Toolbar({
  onPrevLook,
  onNextLook,
  onSetVariationNormal,
  onSetVariationHigh,
  onSetVariationHighest,
  currentVariation = "normal",
  onResetOverride,
  onResetAll,
}: ToolbarProps) {
  const activeVariation = currentVariation ?? "normal";

  return (
    <div className="toolbar-stack">
      <div className="engine-card">
        <div className="engine-card-title">LOOK NAVIGATION</div>
        <div className="chip-grid toolbar-grid">
          <button type="button" className="chip" onClick={onPrevLook}>
            Prev Look
          </button>
          <button type="button" className="chip" onClick={onNextLook}>
            Next Look
          </button>
        </div>
      </div>

      <div className="engine-card">
        <div className="engine-card-title">VARIATION</div>
        <div className="chip-grid toolbar-grid">
          <button
            type="button"
            className={`chip ${activeVariation === "normal" ? "active" : ""}`}
            data-variation="normal"
            onClick={onSetVariationNormal}
          >
            Normal
          </button>

          <button
            type="button"
            className={`chip ${activeVariation === "high" ? "active" : ""}`}
            data-variation="high"
            onClick={onSetVariationHigh}
          >
            High
          </button>

          <button
            type="button"
            className={`chip ${activeVariation === "highest" ? "active" : ""}`}
            data-variation="highest"
            onClick={onSetVariationHighest}
          >
            Highest
          </button>
        </div>
      </div>

      <div className="engine-card">
        <div className="engine-card-title">RESET</div>
        <div className="chip-grid toolbar-grid">
          <button type="button" className="chip" onClick={onResetOverride}>
            Reset Override
          </button>
          <button type="button" className="chip" onClick={onResetAll}>
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
}

export default Toolbar;
