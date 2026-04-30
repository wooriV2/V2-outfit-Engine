export type BaseAxisId =
  | "LATEX_SURFACE"
  | "COATED_SURFACE"
  | "METALLIC_SURFACE"
  | "WET_SURFACE"
  | "FABRIC_TENSION"
  | "VOID_SURFACE"
  | "FLOW_SURFACE";

export type OutfitTypeId =
  | "DRESS"
  | "TWO_PIECE"
  | "THREE_PIECE"
  | "JUMPSUIT"
  | "SWIMWEAR"
  | "CORSET_SET"
  | "BRA_TOP_SET"
  | "BANDEAU_SET";

export type StyleLayerId =
  | "ROYAL"
  | "POWER"
  | "CHAMPAGNE"
  | "DARK_MINIMAL"
  | "NEON_NOIR"
  | "LACE"
  | "METAL"
  | "SILK"
  | "VOID"
  | null;

export type ForceLayerId = "DOMINANCE" | "SOFT_POWER" | null;

export type IntensityId = "LOW" | "MID" | "HIGH" | "EXTREME";

export type LookRoleId = "REPRESENTATIVE" | "GLAM" | "INTENSITY" | "CHARACTER";

export type V2Section = Record<string, string[]>;

export type V2Sections = {
  body: V2Section;
  outfit: V2Section;
  scene: V2Section;
  stylePlus: V2Section;
  advanced: V2Section;
};

export type V2LayerPatch = {
  id: string;
  label?: string;
  description: string;

  body?: V2Section;
  outfit?: V2Section;
  scene?: V2Section;
  stylePlus?: V2Section;
  advanced?: V2Section;

  controlled?: string[];
  negative?: string[];
};

export type V2BaseAxis = V2LayerPatch & {
  id: BaseAxisId;
  label: string;
};

export type V2OutfitTypeLayer = V2LayerPatch & {
  id: OutfitTypeId;
  label: string;
};

export type V2StyleLayer = V2LayerPatch & {
  id: Exclude<StyleLayerId, null>;
  label: string;
};

export type V2ForceLayer = V2LayerPatch & {
  id: Exclude<ForceLayerId, null>;
  label: string;
};

export type V2IntensityLayer = V2LayerPatch & {
  id: IntensityId;
  label: string;
};

export type ResolveV2StateParams = {
  baseAxisId: BaseAxisId;
  outfitTypeId?: OutfitTypeId;
  styleLayerId?: StyleLayerId | null;
  forceLayerId?: ForceLayerId | null;
  intensityId?: IntensityId;
  lookRoleId?: LookRoleId;
};

export type V2EngineState = {
  baseAxisId: BaseAxisId;
  outfitTypeId: OutfitTypeId;
  styleLayerId: StyleLayerId | null;
  forceLayerId: ForceLayerId | null;
  intensityId: IntensityId;
  lookRoleId: LookRoleId;

  label: string;
  concept: string;

  controlled: string[];
  negative: string[];

  body: V2Section;
  outfit: V2Section;
  scene: V2Section;
  stylePlus: V2Section;
  advanced: V2Section;
};
