import type { CSSProperties } from "react";
import type { DiffToken } from "../engine_v2/diffPrompt";

type Props = {
  title: string;
  tokens: DiffToken[];
};

function getTokenStyle(type: DiffToken["type"]): CSSProperties {
  if (type === "added") {
    return {
      border: "1px solid #3b82f6",
      background: "rgba(59, 130, 246, 0.16)",
      color: "#dbeafe",
    };
  }

  return {
    border: "1px solid #ef4444",
    background: "rgba(239, 68, 68, 0.14)",
    color: "#fee2e2",
    textDecoration: "line-through",
  };
}

export default function DiffViewer({ title, tokens }: Props) {
  return (
    <div className="engine-card">
      <div className="engine-card-title">{title}</div>

      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          lineHeight: 1.6,
        }}
      >
        {tokens.map((token, index) => (
          <span
            key={`${token.type}-${token.text}-${index}`}
            style={{
              ...getTokenStyle(token.type),
              padding: "4px 8px",
              borderRadius: 999,
              fontSize: 12,
            }}
          >
            {token.type === "added" ? "+ " : "- "}
            {token.text}
          </span>
        ))}
      </div>

      {tokens.length === 0 && (
        <div
          style={{
            fontSize: 12,
            opacity: 0.75,
          }}
        >
          No visible differences.
        </div>
      )}

      <div
        style={{
          marginTop: 12,
          fontSize: 12,
          opacity: 0.75,
        }}
      >
        <span style={{ marginRight: 12 }}>Blue = V2 added</span>
        <span>Red = V1 removed</span>
      </div>
    </div>
  );
}
