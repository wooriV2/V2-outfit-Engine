import { useMemo, useState } from "react";
import { PRESET_ORDER } from "../data/presetDefinitions";
import { resolveEngineState } from "../engine/resolveEngineState";
import {
  VARIATION_ORDER,
  type VariationId,
} from "../engine/variationOverrides";
import { generatePrompt, type PromptMode } from "../utils/generatePrompt";
import type {
  EngineOverrideState,
  EngineSectionKey,
  EngineState,
  PresetId,
} from "../types/engine";

type LookSlot = 0 | 1 | 2 | 3;

type UseEngineResult = {
  presetId: PresetId;
  lookIndex: LookSlot;
  variationId: VariationId;
  promptMode: PromptMode;
  override: EngineOverrideState;
  resolved: EngineState;
  prompt: string;
  selectPreset: (nextPresetId: PresetId) => void;
  selectLook: (nextLookIndex: LookSlot) => void;
  selectVariation: (nextVariationId: VariationId) => void;
  setPromptMode: (nextPromptMode: PromptMode) => void;
  clearVariation: () => void;
  nextLook: () => void;
  prevLook: () => void;
  updateOverride: (
    section: EngineSectionKey,
    field: string,
    value: string[]
  ) => void;
  patchOverride: (patch: EngineOverrideState) => void;
  clearOverrideField: (section: EngineSectionKey, field: string) => void;
  resetOverride: () => void;
  resetAll: (nextPresetId?: PresetId) => void;
};

const DEFAULT_PRESET: PresetId = PRESET_ORDER[0];
const DEFAULT_LOOK: LookSlot = 0;
const DEFAULT_VARIATION: VariationId = VARIATION_ORDER[0];
const DEFAULT_PROMPT_MODE: PromptMode = "gemini";

export const useEngine = (): UseEngineResult => {
  const [presetId, setPresetId] = useState<PresetId>(DEFAULT_PRESET);
  const [lookIndex, setLookIndex] = useState<LookSlot>(DEFAULT_LOOK);
  const [variationId, setVariationId] =
    useState<VariationId>(DEFAULT_VARIATION);
  const [promptMode, setPromptMode] = useState<PromptMode>(DEFAULT_PROMPT_MODE);
  const [override, setOverride] = useState<EngineOverrideState>({});

  const resolved = useMemo(() => {
    return resolveEngineState({
      presetId,
      lookIndex,
      variationId,
      override,
    });
  }, [presetId, lookIndex, variationId, override]);

  const prompt = useMemo(
    () => generatePrompt(resolved, promptMode, presetId, `look${lookIndex}`),
    [resolved, promptMode, presetId, lookIndex]
  );

  const selectPreset = (nextPresetId: PresetId) => {
    setPresetId(nextPresetId);
    setLookIndex(0);
    setVariationId(DEFAULT_VARIATION);
    setOverride({});
  };

  const selectLook = (nextLookIndex: LookSlot) => {
    setLookIndex(nextLookIndex);
    setVariationId(DEFAULT_VARIATION);
    setOverride({});
  };

  const selectVariation = (nextVariationId: VariationId) => {
    setVariationId(nextVariationId);
  };

  const clearVariation = () => {
    setVariationId(DEFAULT_VARIATION);
  };

  const nextLook = () => {
    setLookIndex((prev) => ((prev + 1) % 4) as LookSlot);
    setVariationId(DEFAULT_VARIATION);
    setOverride({});
  };

  const prevLook = () => {
    setLookIndex((prev) => ((prev + 3) % 4) as LookSlot);
    setVariationId(DEFAULT_VARIATION);
    setOverride({});
  };

  const updateOverride = (
    section: EngineSectionKey,
    field: string,
    value: string[]
  ) => {
    setOverride((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] ?? {}),
        [field]: value,
      },
    }));
  };

  const patchOverride = (patch: EngineOverrideState) => {
    setOverride((prev) => ({
      ...prev,
      body: {
        ...(prev.body ?? {}),
        ...(patch.body ?? {}),
      },
      outfit: {
        ...(prev.outfit ?? {}),
        ...(patch.outfit ?? {}),
      },
      scene: {
        ...(prev.scene ?? {}),
        ...(patch.scene ?? {}),
      },
      stylePlus: {
        ...(prev.stylePlus ?? {}),
        ...(patch.stylePlus ?? {}),
      },
      advanced: {
        ...(prev.advanced ?? {}),
        ...(patch.advanced ?? {}),
      },
      ...(patch.label !== undefined ? { label: patch.label } : {}),
      ...(patch.concept !== undefined ? { concept: patch.concept } : {}),
      ...(patch.corePrompt !== undefined
        ? { corePrompt: patch.corePrompt }
        : {}),
      ...(patch.controlled !== undefined
        ? { controlled: patch.controlled }
        : {}),
      ...(patch.negative !== undefined ? { negative: patch.negative } : {}),
    }));
  };

  const clearOverrideField = (section: EngineSectionKey, field: string) => {
    setOverride((prev) => {
      const nextSection = { ...(prev[section] ?? {}) };
      delete nextSection[field];

      return {
        ...prev,
        [section]: nextSection,
      };
    });
  };

  const resetOverride = () => {
    setOverride({});
  };

  const resetAll = (nextPresetId?: PresetId) => {
    setPresetId(nextPresetId ?? DEFAULT_PRESET);
    setLookIndex(0);
    setVariationId(DEFAULT_VARIATION);
    setPromptMode(DEFAULT_PROMPT_MODE);
    setOverride({});
  };

  return {
    presetId,
    lookIndex,
    variationId,
    promptMode,
    override,
    resolved,
    prompt,
    selectPreset,
    selectLook,
    selectVariation,
    setPromptMode,
    clearVariation,
    nextLook,
    prevLook,
    updateOverride,
    patchOverride,
    clearOverrideField,
    resetOverride,
    resetAll,
  };
};
