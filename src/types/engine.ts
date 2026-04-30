/**
 * V2 Engine types
 *
 * 구조 원칙:
 * - preset + look + override
 * - Look = full-look seed
 * - 모든 section은 완전 상태
 */

export type PresetId =
  | "LATEX_VENOM"
  | "DANGEROUS_LACE"
  | "ROYAL_SENSUAL"
  | "POWER_SUIT"
  | "METAL_SEDUCTION"
  | "SAVAGE_LEATHER"
  | "SOFT_POWER"
  | "GLOSSY_MUSCLE"
  | "BONDAGE_CHIC"
  | "WET_AND_WILD"
  | "NEON_NOIR"
  | "FITNESS_DOMINANCE"
  | "CHAMPAGNE_GLAM"
  | "MONOCHROME_SHADOW"
  | "GLASS_TRANSPARENCY"
  | "SILK_TENSION"
  | "AFTER_DARK_MINIMAL"
  | "ZERO_GRAVITY"
  | "LIGHT_DRIVEN"
  | "TENSION_FLOW"
  | "CIPHER_SKIN"
  | "SOVEREIGN_VOID";

export type EngineSectionKey =
  | "body"
  | "outfit"
  | "scene"
  | "stylePlus"
  | "advanced";

export type EngineSectionState = Record<string, string[]>;

export type BodySection = EngineSectionState;
export type OutfitSection = EngineSectionState;
export type SceneSection = EngineSectionState;
export type StylePlusSection = EngineSectionState;
export type AdvancedSection = EngineSectionState;

export type PresetDNA = {
  id: PresetId;
  label: string;
  concept: string;
  corePrompt: string[];
  controlled?: string[];
  negative?: string[];
};

export type PresetDefinition = PresetDNA;

export type VariationId = "normal" | "high" | "highest";

export type PresetLook = {
  presetId: PresetId;
  lookIndex: 0 | 1 | 2 | 3;
  label: string;
  body: BodySection;
  outfit: OutfitSection;
  scene: SceneSection;
  stylePlus: StylePlusSection;
  advanced: AdvancedSection;
};

export type LookSeed = PresetLook;

export type EngineState = {
  presetId: PresetId;
  lookIndex: number;
  variationId?: VariationId | null;

  id?: PresetId;
  label?: string;
  concept?: string;
  corePrompt?: string[];
  controlled?: string[];
  negative?: string[];

  body: BodySection;
  outfit: OutfitSection;
  scene: SceneSection;
  stylePlus: StylePlusSection;
  advanced: AdvancedSection;
};

export type EngineOverrideState = Partial<{
  variationId: VariationId | null;

  body: Partial<BodySection>;
  outfit: Partial<OutfitSection>;
  scene: Partial<SceneSection>;
  stylePlus: Partial<StylePlusSection>;
  advanced: Partial<AdvancedSection>;

  label: string;
  concept: string;
  corePrompt: string[];
  controlled: string[];
  negative: string[];
}>;

export type SectionOptionDefinition = {
  key: string;
  label: string;
  options: string[];
};

export type SectionOptionDefinitionMap = {
  body: SectionOptionDefinition[];
  outfit: SectionOptionDefinition[];
  scene: SectionOptionDefinition[];
  stylePlus: SectionOptionDefinition[];
  advanced: SectionOptionDefinition[];
};
