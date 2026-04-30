import React from "react";

type Props = {
  value?: string[];
  options: string[];
  onSelect: (value: string[]) => void;
};

export default function OptionChipGroup({
  value = [],
  options,
  onSelect,
}: Props) {
  return (
    <div className="option-grid">
      {options.map((option) => {
        const isActive = value.includes(option);

        return (
          <button
            key={option}
            type="button"
            className={`option-chip ${isActive ? "active" : ""}`}
            aria-pressed={isActive}
            onClick={() => onSelect([option])} // 🔥 핵심: 배열로 전달
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
