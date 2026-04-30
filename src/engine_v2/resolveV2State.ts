import { baseAxes } from "./baseAxes";
import { forceLayers } from "./forceLayers";
import { getV2BaseAxisGuards, getV2GlobalGuards } from "./guards";
import { intensityLayers } from "./intensityLayers";
import { lookRoleLayers } from "./lookRoleLayers";
import { getOutfitTypeLayer } from "./outfitTypeLayers";
import { styleLayers } from "./styleLayers";
import type {
  BaseAxisId,
  ForceLayerId,
  IntensityId,
  LookRoleId,
  OutfitTypeId,
  ResolveV2StateParams,
  StyleLayerId,
  V2EngineState,
  V2LayerPatch,
  V2Section,
  V2Sections,
} from "./types";

function cloneSection(section?: V2Section): V2Section {
  return section ? { ...section } : {};
}

function mergeSection(base: V2Section, patch?: V2Section): V2Section {
  if (!patch) {
    return { ...base };
  }

  return {
    ...base,
    ...patch,
  };
}

function mergeSections(
  base: V2Sections,
  patch: Partial<V2Sections>
): V2Sections {
  return {
    body: mergeSection(base.body, patch.body),
    outfit: mergeSection(base.outfit, patch.outfit),
    scene: mergeSection(base.scene, patch.scene),
    stylePlus: mergeSection(base.stylePlus, patch.stylePlus),
    advanced: mergeSection(base.advanced, patch.advanced),
  };
}

function toInitialSections(layer: V2LayerPatch): V2Sections {
  return {
    body: cloneSection(layer.body),
    outfit: cloneSection(layer.outfit),
    scene: cloneSection(layer.scene),
    stylePlus: cloneSection(layer.stylePlus),
    advanced: cloneSection(layer.advanced),
  };
}

function applyLayer(base: V2Sections, layer?: V2LayerPatch | null): V2Sections {
  if (!layer) {
    return {
      body: { ...base.body },
      outfit: { ...base.outfit },
      scene: { ...base.scene },
      stylePlus: { ...base.stylePlus },
      advanced: { ...base.advanced },
    };
  }

  return mergeSections(base, layer);
}

function getStyleLayerOrNull(
  styleLayerId?: StyleLayerId | null
): V2LayerPatch | null {
  if (!styleLayerId) {
    return null;
  }

  return styleLayers[styleLayerId] || null;
}

function getForceLayerOrNull(
  forceLayerId?: ForceLayerId | null
): V2LayerPatch | null {
  if (!forceLayerId) {
    return null;
  }

  return forceLayers[forceLayerId] || null;
}

function getIntensityLayer(intensityId?: IntensityId): V2LayerPatch {
  const safeIntensityId = intensityId || "MID";
  const layer = intensityLayers[safeIntensityId];

  if (layer) {
    return layer;
  }

  console.warn(
    `[resolveV2State] Unknown intensityId: ${safeIntensityId}. Falling back to MID.`
  );

  return intensityLayers.MID;
}

function getLookRoleLayer(lookRoleId?: LookRoleId): V2LayerPatch {
  const safeLookRoleId = lookRoleId || "REPRESENTATIVE";
  const layer = lookRoleLayers[safeLookRoleId];

  if (layer) {
    return layer;
  }

  console.warn(
    `[resolveV2State] Unknown lookRoleId: ${safeLookRoleId}. Falling back to REPRESENTATIVE.`
  );

  return lookRoleLayers.REPRESENTATIVE;
}

function buildLabel(
  baseAxisId: BaseAxisId,
  outfitTypeId: OutfitTypeId,
  styleLayerId: StyleLayerId | null,
  forceLayerId: ForceLayerId | null,
  intensityId: IntensityId,
  lookRoleId: LookRoleId
): string {
  return [
    baseAxisId,
    outfitTypeId,
    styleLayerId || "NO_STYLE",
    forceLayerId || "NO_FORCE",
    intensityId,
    lookRoleId,
  ].join(" / ");
}

function buildConcept(layers: V2LayerPatch[]): string {
  return layers
    .map((layer) => layer.description)
    .filter(Boolean)
    .join(" + ");
}

function collectControlled(
  baseAxisId: BaseAxisId,
  layers: V2LayerPatch[]
): string[] {
  const layerControlled = layers.reduce<string[]>((acc, layer) => {
    return acc.concat(layer.controlled || []);
  }, []);

  return layerControlled.concat(
    getV2GlobalGuards(),
    getV2BaseAxisGuards(baseAxisId)
  );
}

function collectNegative(layers: V2LayerPatch[]): string[] {
  return layers.reduce<string[]>((acc, layer) => {
    return acc.concat(layer.negative || []);
  }, []);
}

export function resolveV2State({
  baseAxisId,
  outfitTypeId = "DRESS",
  styleLayerId = null,
  forceLayerId = null,
  intensityId = "MID",
  lookRoleId = "REPRESENTATIVE",
}: ResolveV2StateParams): V2EngineState {
  const baseAxis = baseAxes[baseAxisId];

  if (!baseAxis) {
    throw new Error("[resolveV2State] Unknown baseAxisId: " + baseAxisId);
  }

  const outfitTypeLayer = getOutfitTypeLayer(outfitTypeId);
  const styleLayer = getStyleLayerOrNull(styleLayerId);
  const forceLayer = getForceLayerOrNull(forceLayerId);
  const intensityLayer = getIntensityLayer(intensityId);
  const lookRoleLayer = getLookRoleLayer(lookRoleId);

  const sectionsAfterBase = toInitialSections(baseAxis);
  const sectionsAfterOutfitType = applyLayer(
    sectionsAfterBase,
    outfitTypeLayer
  );
  const sectionsAfterStyle = applyLayer(sectionsAfterOutfitType, styleLayer);
  const sectionsAfterForce = applyLayer(sectionsAfterStyle, forceLayer);
  const sectionsAfterIntensity = applyLayer(sectionsAfterForce, intensityLayer);
  const finalSections = applyLayer(sectionsAfterIntensity, lookRoleLayer);

  const activeLayers: V2LayerPatch[] = [
    baseAxis,
    outfitTypeLayer,
    ...(styleLayer ? [styleLayer] : []),
    ...(forceLayer ? [forceLayer] : []),
    intensityLayer,
    lookRoleLayer,
  ];

  return {
    baseAxisId,
    outfitTypeId,
    styleLayerId,
    forceLayerId,
    intensityId,
    lookRoleId,

    label: buildLabel(
      baseAxisId,
      outfitTypeId,
      styleLayerId,
      forceLayerId,
      intensityId,
      lookRoleId
    ),

    concept: buildConcept(activeLayers),
    controlled: collectControlled(baseAxisId, activeLayers),
    negative: collectNegative(activeLayers),

    body: finalSections.body,
    outfit: finalSections.outfit,
    scene: finalSections.scene,
    stylePlus: finalSections.stylePlus,
    advanced: finalSections.advanced,
  };
}
