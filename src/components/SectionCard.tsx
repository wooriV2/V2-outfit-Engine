import React from "react";
import type { EngineSectionState } from "../types/engine";

type Props = {
  title: string;
  data: EngineSectionState;
};

export default function SectionCard({ title, data }: Props) {
  const entries = Object.entries(data).filter(
    ([, value]) => value && value.length > 0
  );

  return (
    <div className="engine-card">
      <div className="engine-card-title">{title}</div>

      {entries.length === 0 ? (
        <div className="empty-text">No values selected</div>
      ) : (
        <div className="value-summary-table">
          {entries.map(([key, value]) => (
            <div className="value-summary-row" key={key}>
              <div className="value-summary-key">{key}</div>
              <div className="value-summary-value">{value.join(", ")}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
