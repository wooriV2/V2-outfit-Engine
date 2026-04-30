import { buildLookRoleControl } from "./lookRoleControl";
import { buildRealismLayer } from "./realismLayer";
import type { LookRoleId, V2EngineState, V2Section } from "./types";

export type FormattedV2Prompt = {
  positive: string;
  negative: string;
};

function flattenSection(
  section: V2Section,
  excludeKeys: string[] = []
): string[] {
  return Object.entries(section).reduce<string[]>((acc, [key, value]) => {
    if (excludeKeys.includes(key)) {
      return acc;
    }

    return acc.concat(value);
  }, []);
}

function getSectionValues(section: V2Section, key: string): string[] {
  return section[key] ?? [];
}

function joinParts(parts: string[]): string {
  return parts.filter(Boolean).join(", ");
}

function buildSection(title: string, content: string): string[] {
  if (!content) {
    return [];
  }

  return [`[${title}]`, content];
}

function buildBaseAxisLockBlock(state: V2EngineState): string[] {
  return [
    "[BASE AXIS LOCK]",
    `Selected base axis: ${state.baseAxisId}.`,
    "- The selected base axis must remain the dominant visual identity.",
    "- Style layer, force layer, intensity, and look role may modify presentation only.",
    "- Do not allow any layer to replace, dilute, or overpower the selected base axis.",
  ];
}

function buildStyleLayerControlBlock(state: V2EngineState): string[] {
  if (!state.styleLayerId) {
    return [
      "[STYLE LAYER CONTROL]",
      "No style layer is selected.",
      "- Keep the style neutral.",
      "- Do not introduce an additional style family.",
      "- Let the selected base axis, intensity, and look role define presentation.",
    ];
  }

  return [
    "[STYLE LAYER CONTROL]",
    `Selected style layer: ${state.styleLayerId}.`,
    "- Apply the selected style layer as a presentation modifier only.",
    "- Style layer may affect mood, lighting emphasis, posture attitude, and editorial atmosphere.",
    "- Style layer must not replace the selected base axis.",
  ];
}

export function formatV2Prompt(state: V2EngineState): FormattedV2Prompt {
  const bodyText = joinParts(flattenSection(state.body));

  const outfitText = joinParts(
    flattenSection(state.outfit, ["upperStructure"])
  );

  const upperStructureText = joinParts(
    getSectionValues(state.outfit, "upperStructure")
  );

  const sceneText = joinParts(flattenSection(state.scene));
  const stylePlusText = joinParts(flattenSection(state.stylePlus));
  const advancedText = joinParts(flattenSection(state.advanced));

  const lookRoleBlock = buildLookRoleControl(state.lookRoleId as LookRoleId);

  const baseAxisLockBlock = buildBaseAxisLockBlock(state);
  const styleLayerControlBlock = buildStyleLayerControlBlock(state);
  const realismBlock = buildRealismLayer();

  const controlledText = joinParts(state.controlled);
  const negativeText = joinParts([
    ...state.negative,
    "cgi render",
    "3d render",
    "plastic skin",
    "waxy skin",
    "doll-like face",
    "overly smooth skin",
    "perfect artificial gloss",
    "synthetic highlights",
    "airbrushed body",
    "unrealistic proportions",
    "video game character",
  ]);

  const positiveParts: string[] = [
    ...lookRoleBlock,
    "",
    ...baseAxisLockBlock,
    "",
    ...styleLayerControlBlock,
    "",
    ...realismBlock,
    "",
    "[CONCEPT]",
    state.concept,
    "",
    ...buildSection("BODY", bodyText),
    "",
    ...buildSection("OUTFIT", outfitText),
    "",
    ...buildSection("UPPER STRUCTURE", upperStructureText),
    "",
    ...buildSection("SCENE", sceneText),
    "",
    ...buildSection("STYLE+", stylePlusText),
    "",
    ...buildSection("ADVANCED", advancedText),
    "",
    "[CONTROLLED]",
    controlledText,
  ];

  return {
    positive: positiveParts.join("\n").trim(),
    negative: negativeText,
  };
}
