import type { OutfitTypeId } from "../engine_v2/types";

type Props = {
  selectedOutfitTypeId: OutfitTypeId;
  onSelectOutfitType: (id: OutfitTypeId) => void;
};

const outfitTypeOptions: { id: OutfitTypeId; label: string }[] = [
  { id: "DRESS", label: "Dress" },
  { id: "TWO_PIECE", label: "Two Piece" },
  { id: "THREE_PIECE", label: "Three Piece" },
  { id: "JUMPSUIT", label: "Jumpsuit" },
  { id: "SWIMWEAR", label: "Swimwear" },
  { id: "CORSET_SET", label: "Corset Set" },
  { id: "BRA_TOP_SET", label: "Bra Top Set" },
  { id: "BANDEAU_SET", label: "Bandeau Set" },
];

export default function OutfitTypePanel({
  selectedOutfitTypeId,
  onSelectOutfitType,
}: Props) {
  return (
    <div className="engine-card-sub">
      <div className="engine-card-sub-title">OUTFIT TYPE</div>

      <div className="chip-grid">
        {outfitTypeOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`chip ${
              selectedOutfitTypeId === option.id ? "active" : ""
            }`}
            onClick={() => onSelectOutfitType(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
