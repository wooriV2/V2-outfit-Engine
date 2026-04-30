type Props = {
  baseAxisId: string;
  outfitTypeId?: string;
  styleLayerId?: string | null;
  forceLayerId?: string | null;
  intensityId: string;
  lookRoleId: string;
};

export default function ValueSummary({
  baseAxisId,
  outfitTypeId,
  styleLayerId,
  forceLayerId,
  intensityId,
  lookRoleId,
}: Props) {
  return (
    <div className="engine-card">
      <div className="engine-card-title">CURRENT V2 STATE</div>

      <div className="value-summary-table">
        <div className="value-summary-row">
          <div className="value-summary-key">BaseAxis</div>
          <div className="value-summary-value">{baseAxisId}</div>
        </div>

        <div className="value-summary-row">
          <div className="value-summary-key">OutfitType</div>
          <div className="value-summary-value">{outfitTypeId || "DRESS"}</div>
        </div>

        <div className="value-summary-row">
          <div className="value-summary-key">Style</div>
          <div className="value-summary-value">{styleLayerId || "NONE"}</div>
        </div>

        <div className="value-summary-row">
          <div className="value-summary-key">Force</div>
          <div className="value-summary-value">{forceLayerId || "NONE"}</div>
        </div>

        <div className="value-summary-row">
          <div className="value-summary-key">Intensity</div>
          <div className="value-summary-value">{intensityId}</div>
        </div>

        <div className="value-summary-row">
          <div className="value-summary-key">LookRole</div>
          <div className="value-summary-value">{lookRoleId}</div>
        </div>
      </div>
    </div>
  );
}
