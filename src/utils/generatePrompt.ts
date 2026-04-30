import type { EngineState } from "../types/engine";
import formatPromptGemini from "./formatPromptGemini";
import formatPromptRunway from "./formatPromptRunway";

export type PromptMode = "raw" | "gemini" | "runway";
type LookCode = "look0" | "look1" | "look2" | "look3";

const flattenValues = (
  section: Record<string, string[]> | undefined
): string[] => {
  if (!section) return [];

  return Object.values(section).reduce<string[]>(
    (acc, cur) => acc.concat(cur ?? []),
    []
  );
};

function normalizePresetCode(
  state: EngineState,
  presetCode?: string
): string | undefined {
  if (presetCode?.trim()) return presetCode.trim();

  const candidates = [
    (state as Record<string, unknown>)?.presetCode,
    (state as Record<string, unknown>)?.presetId,
    (state as Record<string, unknown>)?.preset,
    (state as Record<string, unknown>)?.presetName,
    (state as Record<string, unknown>)?.id,
  ];

  for (const value of candidates) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return undefined;
}

function inferLookCodeFromIndex(value: unknown): LookCode | undefined {
  if (typeof value !== "number") return undefined;
  if (value === 0) return "look0";
  if (value === 1) return "look1";
  if (value === 2) return "look2";
  if (value === 3) return "look3";
  return undefined;
}

function normalizeLookCode(
  state: EngineState,
  lookCode?: string
): string | undefined {
  if (lookCode?.trim()) return lookCode.trim();

  const directCandidates = [
    (state as Record<string, unknown>)?.lookCode,
    (state as Record<string, unknown>)?.look,
    (state as Record<string, unknown>)?.lookId,
    (state as Record<string, unknown>)?.recommendedLook,
  ];

  for (const value of directCandidates) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  const indexedCandidates = [
    (state as Record<string, unknown>)?.lookIndex,
    (state as Record<string, unknown>)?.selectedLookIndex,
  ];

  for (const value of indexedCandidates) {
    const mapped = inferLookCodeFromIndex(value);
    if (mapped) return mapped;
  }

  return undefined;
}

function normalizeOutfitToken(value: string): string {
  const trimmed = value.trim();

  if (trimmed === "TWO PIECE") {
    return "TWO-PIECE OUTFIT (single person, matching top and bottom set)";
  }

  if (trimmed === "ONE PIECE") {
    return "ONE-PIECE OUTFIT";
  }

  return trimmed;
}

function normalizeBodyToken(value: string): string {
  return value.trim();
}

function normalizeSceneToken(value: string): string {
  return value.trim();
}

function normalizeStyleToken(value: string): string {
  return value.trim();
}

function normalizeAdvancedToken(value: string): string {
  return value.trim();
}

function normalizeSectionValues(
  sectionName: "body" | "outfit" | "scene" | "stylePlus" | "advanced",
  values: string[]
): string[] {
  return values
    .map((value) => {
      switch (sectionName) {
        case "body":
          return normalizeBodyToken(value);
        case "outfit":
          return normalizeOutfitToken(value);
        case "scene":
          return normalizeSceneToken(value);
        case "stylePlus":
          return normalizeStyleToken(value);
        case "advanced":
          return normalizeAdvancedToken(value);
        default:
          return value.trim();
      }
    })
    .filter(Boolean);
}

function buildOrientationRules(): string[] {
  return [
    "STRICTLY VERTICAL PORTRAIT",
    "PORTRAIT ORIENTATION ONLY",
    "FULL-LENGTH VERTICAL FRAME",
    "NO HORIZONTAL COMPOSITION",
    "NO LANDSCAPE ORIENTATION",
  ];
}

function buildSubjectRules(): string[] {
  return [
    "SINGLE SUBJECT ONLY",
    "ONE WOMAN ONLY",
    "NO SECOND PERSON",
    "NO DUPLICATE SUBJECT",
    "NO CROWD",
    "NO GROUP SHOT",
  ];
}

function buildSafetyOutputRules(): string[] {
  return [...buildOrientationRules(), ...buildSubjectRules()];
}

export function generateRawPrompt(state: EngineState): string {
  const parts: string[] = [];

  if (state.corePrompt?.length) {
    parts.push(state.corePrompt.join(", "));
  }

  parts.push(`[OUTPUT RULES] ${buildSafetyOutputRules().join(", ")}`);

  if (state.body) {
    const bodyValues = normalizeSectionValues(
      "body",
      flattenValues(state.body as unknown as Record<string, string[]>)
    );

    if (bodyValues.length) {
      parts.push(`[BODY ENGINE] ${bodyValues.join(", ")}`);
    }
  }

  if (state.outfit) {
    const outfitValues = normalizeSectionValues(
      "outfit",
      flattenValues(state.outfit as unknown as Record<string, string[]>)
    );

    if (outfitValues.length) {
      parts.push(`[OUTFIT] ${outfitValues.join(", ")}`);
    }
  }

  if (state.scene) {
    const sceneValues = normalizeSectionValues(
      "scene",
      flattenValues(state.scene as unknown as Record<string, string[]>)
    );

    if (sceneValues.length) {
      parts.push(`[SCENE] ${sceneValues.join(", ")}`);
    }
  }

  if (state.stylePlus) {
    const styleValues = normalizeSectionValues(
      "stylePlus",
      flattenValues(state.stylePlus as unknown as Record<string, string[]>)
    );

    if (styleValues.length) {
      parts.push(`[STYLE+] ${styleValues.join(", ")}`);
    }
  }

  if (state.advanced) {
    const advancedValues = normalizeSectionValues(
      "advanced",
      flattenValues(state.advanced as unknown as Record<string, string[]>)
    );

    if (advancedValues.length) {
      parts.push(`[ADVANCED] ${advancedValues.join(", ")}`);
    }
  }

  if (state.controlled?.length) {
    parts.push(`[CONTROLLED] ${state.controlled.join(", ")}`);
  }

  if (state.negative?.length) {
    const normalizedNegative = [
      ...state.negative,
      "multiple people",
      "two women",
      "group shot",
      "duplicate person",
      "horizontal frame",
      "landscape frame",
    ];

    parts.push(`[NEGATIVE] ${normalizedNegative.join(", ")}`);
  }

  return parts.filter(Boolean).join("\n\n");
}

/**
 * Single entry point for prompt generation.
 *
 * - raw    -> raw prompt
 * - gemini -> gemini wrapper + raw prompt
 * - runway -> runway formatter
 */
export function generatePrompt(
  state: EngineState,
  mode: PromptMode = "raw",
  presetCode?: string,
  lookCode?: string
): string {
  const rawPrompt = generateRawPrompt(state);
  const resolvedPresetCode = normalizePresetCode(state, presetCode);
  const resolvedLookCode = normalizeLookCode(state, lookCode);

  switch (mode) {
    case "gemini":
      return formatPromptGemini({
        state,
        rawPrompt,
        presetCode: resolvedPresetCode,
        lookCode: resolvedLookCode,
      });

    case "runway":
      return formatPromptRunway(state);

    case "raw":
    default:
      return rawPrompt;
  }
}
