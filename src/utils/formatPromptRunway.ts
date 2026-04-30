import type { EngineState } from "../types/engine";

const get = (
  section: Record<string, string[]> | undefined,
  key: string
): string => section?.[key]?.[0] ?? "";

const lower = (v: string) => v.toLowerCase();

const includesAny = (text: string, keywords: string[]): boolean => {
  return keywords.some((keyword) => text.includes(keyword));
};

const buildSubjectMotion = (state: EngineState): string[] => {
  const material = lower(get(state.outfit, "material"));
  const hairStyle = lower(get(state.body, "hairStyle"));
  const pose = lower(get(state.scene, "pose"));
  const mood = lower(get(state.outfit, "mood"));
  const variationLevel = lower(get(state.advanced, "variationLevel"));
  const expression = lower(get(state.stylePlus, "expression"));

  const motions: string[] = [
    "subtle breathing motion",
    "slight natural head movement",
    "gentle posture micro-adjustment",
  ];

  if (
    hairStyle &&
    !includesAny(hairStyle, ["short cut", "bob", "buzz", "pixie"])
  ) {
    motions.push("soft hair movement");
  }

  if (includesAny(material, ["latex", "chrome", "metallic"])) {
    motions.push("delicate highlight movement across the surface");
  }

  if (
    includesAny(material, [
      "satin",
      "soft fabric",
      "stretch fabric",
      "suit fabric",
    ])
  ) {
    motions.push("subtle fabric response to motion");
  }

  if (pose && includesAny(pose, ["standing", "static", "symmetrical"])) {
    motions.push("maintain a stable upright pose");
  }

  if (mood && includesAny(mood, ["glam", "elegant", "luxury"])) {
    motions.push("elegant controlled movement");
  }

  if (expression && includesAny(expression, ["intense", "cold"])) {
    motions.push("slight eye focus shift");
  }

  if (variationLevel.includes("3")) {
    motions.push("slightly stronger visual tension");
  } else if (variationLevel.includes("2")) {
    motions.push("slightly enhanced subject presence");
  }

  return motions;
};

const buildCameraMotion = (state: EngineState): string => {
  const angle = lower(get(state.stylePlus, "angle"));
  const framing = lower(get(state.stylePlus, "framing"));
  const variationLevel = lower(get(state.advanced, "variationLevel"));

  if (variationLevel.includes("3")) {
    return "slow push-in camera move";
  }

  if (framing.includes("full body")) {
    return "very slow push-in camera move";
  }

  if (angle.includes("side")) {
    return "subtle lateral camera drift";
  }

  return "slow push-in camera move";
};

const buildSafeguards = (): string[] => {
  return [
    "maintain face consistency",
    "preserve identity",
    "preserve outfit exactly",
    "preserve anatomy",
    "no extra people",
    "no duplicated body parts",
    "no sudden motion",
  ];
};

const dedupe = (items: string[]): string[] => {
  return Array.from(new Set(items.filter(Boolean)));
};

export function formatPromptRunway(state: EngineState): string {
  const parts = dedupe([
    ...buildSubjectMotion(state),
    buildCameraMotion(state),
    ...buildSafeguards(),
  ]);

  return parts.join(", ");
}

export default formatPromptRunway;
