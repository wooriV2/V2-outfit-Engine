import type { EngineSectionKey } from "../types/engine";
import OptionChipGroup from "./OptionChipGroup";
import ValueSummary from "./ValueSummary";

type SectionValues = Record<string, string[]>;

type OptionDefinition = {
  key: string;
  label: string;
  options: string[];
};

type Props = {
  title: string;
  section: EngineSectionKey;
  values: SectionValues;
  definitions: OptionDefinition[];
  onChange: (section: EngineSectionKey, key: string, value: string[]) => void;
  isCollapsed?: boolean;
  onToggle?: () => void;
};

export default function SectionSelector({
  title,
  section,
  values,
  definitions,
  onChange,
  isCollapsed = false,
  onToggle,
}: Props) {
  const selectedCount = definitions.reduce((count, item) => {
    const currentValue = values[item.key];
    return currentValue && currentValue.length > 0 ? count + 1 : count;
  }, 0);

  return (
    <div className="engine-card">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: isCollapsed ? 0 : 14,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <div className="engine-card-title" style={{ marginBottom: 0 }}>
            {title}
          </div>

          <div
            style={{
              fontSize: 12,
              opacity: 0.75,
              letterSpacing: "0.04em",
            }}
          >
            {selectedCount}/{definitions.length} selected
          </div>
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
        <>
          <div className="selector-grid">
            {definitions.map((item) => (
              <div className="selector-block" key={item.key}>
                <div className="selector-label">{item.label}</div>
                <OptionChipGroup
                  value={values[item.key] ?? []}
                  options={item.options}
                  onSelect={(nextValue) =>
                    onChange(section, item.key, nextValue)
                  }
                />
              </div>
            ))}
          </div>

          <div className="current-values-box">
            <div className="current-values-title">CURRENT VALUES</div>
            <ValueSummary values={values} />
          </div>
        </>
      )}
    </div>
  );
}
