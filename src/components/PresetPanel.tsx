import React from "react";
import { PRESET_ORDER, presetDefinitions } from "../data/presetDefinitions";
import type { PresetId } from "../types/engine";

type Props = {
  activePreset: PresetId;
  onSelect: (presetId: PresetId) => void;
  isCollapsed?: boolean;
  onToggle?: () => void;
};

export default function PresetPanel({
  activePreset,
  onSelect,
  isCollapsed = false,
  onToggle,
}: Props) {
  return (
    <div className="engine-card">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: isCollapsed ? 0 : 14,
        }}
      >
        <div className="engine-card-title" style={{ marginBottom: 0 }}>
          0. PRESET
        </div>

        <button
          type="button"
          onClick={onToggle}
          className="chip"
          style={{
            cursor: "pointer",
            minWidth: 78,
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          {isCollapsed ? "Open" : "Close"}
        </button>
      </div>

      {!isCollapsed && (
        <div className="chip-grid">
          {PRESET_ORDER.map((presetId) => {
            const isActive = presetId === activePreset;

            return (
              <button
                key={presetId}
                type="button"
                className={`chip ${isActive ? "active" : ""}`}
                onClick={() => onSelect(presetId)}
              >
                {presetDefinitions[presetId].label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
