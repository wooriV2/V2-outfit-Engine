import { presetDefinitions } from "../data/presetDefinitions";
import { presetLooks } from "../data/presetLooks";
import type {
  EngineOverrideState,
  EngineState,
  PresetDefinition,
  PresetId,
  LookSeed,
} from "../types/engine";
import { getVariationOverride, type VariationId } from "./variationOverrides";

// 🔥 추가
import {
  getGlobalGuardPrompts,
  getLookRoleGuardPrompts,
  getPresetGuardPrompts,
} from "./globalGuards";

type ResolveEngineStateParams = {
  presetId: PresetId;
  lookIndex: number;
  override?: EngineOverrideState;
  variationId?: VariationId | null;
};

type LookCode = "look0" | "look1" | "look2" | "look3";

function toLookCode(lookIndex: number): LookCode {
  if (lookIndex === 0) return "look0";
  if (lookIndex === 1) return "look1";
  if (lookIndex === 2) return "look2";
  return "look3";
}

function mergeSection(
  base: Record<string, string[]>,
  patch?: Partial<Record<string, string[]>>
): Record<string, string[]> {
  if (!patch) {
    return { ...base };
  }

  const next: Record<string, string[]> = { ...base };

  Object.entries(patch).forEach(([key, value]) => {
    if (value !== undefined) {
      next[key] = value;
    }
  });

  return next;
}

function replaceSection(
  patch?: Partial<Record<string, string[]>>
): Record<string, string[]> | undefined {
  if (!patch) {
    return undefined;
  }

  const next: Record<string, string[]> = {};

  Object.entries(patch).forEach(([key, value]) => {
    if (value !== undefined) {
      next[key] = value;
    }
  });

  return next;
}

function getPresetDefinitionOrThrow(presetId: PresetId): PresetDefinition {
  const preset = presetDefinitions[presetId];

  if (!preset) {
    throw new Error(`[resolveEngineState] Unknown presetId: ${presetId}`);
  }

  return preset;
}

function getLookOrThrow(presetId: PresetId, lookIndex: number): LookSeed {
  const looks = presetLooks[presetId];

  if (!looks || !looks[lookIndex]) {
    throw new Error(
      `[resolveEngineState] Invalid lookIndex ${lookIndex} for ${presetId}`
    );
  }

  return looks[lookIndex];
}

function buildBaseState(
  preset: PresetDefinition,
  look: LookSeed,
  lookIndex: number
): EngineState {
  return {
    presetId: preset.id,
    lookIndex,
    variationId: null,

    id: preset.id,
    label: preset.label,
    concept: preset.concept,
    corePrompt: preset.corePrompt,
    controlled: preset.controlled,
    negative: preset.negative,

    body: { ...look.body },
    outfit: { ...look.outfit },
    scene: { ...look.scene },
    stylePlus: { ...look.stylePlus },
    advanced: { ...look.advanced },

    presetCode: preset.id,
    lookCode: toLookCode(lookIndex),
  } as EngineState;
}

function applyVariationOverride(
  base: EngineState,
  variationOverride?: EngineOverrideState
): EngineState {
  if (!variationOverride) {
    return {
      ...base,
      body: { ...base.body },
      outfit: { ...base.outfit },
      scene: { ...base.scene },
      stylePlus: { ...base.stylePlus },
      advanced: { ...base.advanced },
    };
  }

  const next: EngineState = {
    ...base,
    body: { ...base.body },
    outfit: { ...base.outfit },
    scene: { ...base.scene },
    stylePlus: { ...base.stylePlus },
    advanced: { ...base.advanced },
  };

  if (variationOverride.body) {
    next.body = mergeSection(next.body, variationOverride.body);
  }

  if (variationOverride.outfit) {
    next.outfit = mergeSection(next.outfit, variationOverride.outfit);
  }

  if (variationOverride.scene) {
    next.scene = mergeSection(next.scene, variationOverride.scene);
  }

  if (variationOverride.stylePlus) {
    next.stylePlus = mergeSection(next.stylePlus, variationOverride.stylePlus);
  }

  if (variationOverride.advanced) {
    const replaced = replaceSection(variationOverride.advanced);
    if (replaced) {
      next.advanced = replaced;
    }
  }

  if (variationOverride.label !== undefined) {
    next.label = variationOverride.label;
  }

  if (variationOverride.concept !== undefined) {
    next.concept = variationOverride.concept;
  }

  if (variationOverride.corePrompt !== undefined) {
    next.corePrompt = variationOverride.corePrompt;
  }

  if (variationOverride.controlled !== undefined) {
    next.controlled = variationOverride.controlled;
  }

  if (variationOverride.negative !== undefined) {
    next.negative = variationOverride.negative;
  }

  return next;
}

function applyManualOverride(
  base: EngineState,
  override?: EngineOverrideState
): EngineState {
  if (!override) {
    return {
      ...base,
      body: { ...base.body },
      outfit: { ...base.outfit },
      scene: { ...base.scene },
      stylePlus: { ...base.stylePlus },
      advanced: { ...base.advanced },
    };
  }

  const next: EngineState = {
    ...base,
    body: { ...base.body },
    outfit: { ...base.outfit },
    scene: { ...base.scene },
    stylePlus: { ...base.stylePlus },
    advanced: { ...base.advanced },
  };

  if (override.body) {
    next.body = mergeSection(next.body, override.body);
  }

  if (override.outfit) {
    next.outfit = mergeSection(next.outfit, override.outfit);
  }

  if (override.scene) {
    next.scene = mergeSection(next.scene, override.scene);
  }

  if (override.stylePlus) {
    next.stylePlus = mergeSection(next.stylePlus, override.stylePlus);
  }

  if (override.advanced) {
    next.advanced = mergeSection(next.advanced, override.advanced);
  }

  if (override.label !== undefined) {
    next.label = override.label;
  }

  if (override.concept !== undefined) {
    next.concept = override.concept;
  }

  if (override.corePrompt !== undefined) {
    next.corePrompt = override.corePrompt;
  }

  if (override.controlled !== undefined) {
    next.controlled = override.controlled;
  }

  if (override.negative !== undefined) {
    next.negative = override.negative;
  }

  return next;
}

export function resolveEngineState({
  presetId,
  lookIndex,
  override,
  variationId,
}: ResolveEngineStateParams): EngineState {
  const preset = getPresetDefinitionOrThrow(presetId);
  const look = getLookOrThrow(presetId, lookIndex);

  const base = buildBaseState(preset, look, lookIndex);
  const variationOverride = getVariationOverride(presetId, variationId);
  const withVariation = applyVariationOverride(base, variationOverride);
  const finalState = applyManualOverride(withVariation, override);

  finalState.variationId = variationId ?? null;

  // 🔥 핵심 추가 (Guard 병합)
  finalState.controlled = [
    ...(finalState.controlled ?? []),
    ...getGlobalGuardPrompts(),
    ...getPresetGuardPrompts(presetId),
    ...getLookRoleGuardPrompts(lookIndex as 0 | 1 | 2 | 3),
  ];

  (
    finalState as EngineState & { presetCode?: string; lookCode?: string }
  ).presetCode = presetId;
  (
    finalState as EngineState & { presetCode?: string; lookCode?: string }
  ).lookCode = toLookCode(lookIndex);

  return finalState;
}
