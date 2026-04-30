import React, { useEffect, useState } from "react";

import PresetPanel from "./components/PresetPanel";
import PromptPanel from "./components/PromptPanel";
import SectionSelector from "./components/SectionSelector";
import Toolbar from "./components/Toolbar";

import BaseAxisPanel from "./components/BaseAxisPanel";
import OutfitTypePanel from "./components/OutfitTypePanel";
import StyleLayerPanel from "./components/StyleLayerPanel";
import ForceLayerPanel from "./components/ForceLayerPanel";
import IntensityPanel from "./components/IntensityPanel";
import CompareModePanel from "./components/CompareModePanel";
import DiffViewer from "./components/DiffViewer";
import ValueSummary from "./components/ValueSummary";

import { sectionOptionDefinitions } from "./data/sectionOptionDefinitions";
import { useEngine } from "./hooks/useEngine";

import { resolveV2State } from "./engine_v2/resolveV2State";
import { formatV2Prompt } from "./engine_v2/formatV2Prompt";
import { compressV2Prompt } from "./engine_v2/compressPrompt";
import { exportLightPrompt } from "./engine_v2/exportPrompt";
import { diffPromptParts } from "./engine_v2/diffPrompt";

import type {
  BaseAxisId,
  OutfitTypeId,
  StyleLayerId,
  ForceLayerId,
  IntensityId,
  LookRoleId,
} from "./engine_v2/types";

import type { CompareMode } from "./components/CompareModePanel";
import type { LightMode } from "./engine_v2/exportPrompt";
import type { EngineSectionKey, PresetId } from "./types/engine";
import "./styles.css";

type VariationUiValue = "NORMAL" | "HIGH" | "HIGHEST";

const VALID_BASE_AXIS_IDS: BaseAxisId[] = [
  "LATEX_SURFACE",
  "COATED_SURFACE",
  "METALLIC_SURFACE",
  "WET_SURFACE",
  "FABRIC_TENSION",
  "VOID_SURFACE",
  "FLOW_SURFACE",
];

function normalizeBaseAxisId(value: unknown): BaseAxisId {
  if (VALID_BASE_AXIS_IDS.includes(value as BaseAxisId)) {
    return value as BaseAxisId;
  }

  return "LATEX_SURFACE";
}

function App() {
  const engine = useEngine();

  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({
    preset: false,
    body: true,
    outfit: true,
    scene: true,
    stylePlus: true,
    advanced: true,
  });

  const [baseAxisId, setBaseAxisId] = useState<BaseAxisId>("LATEX_SURFACE");
  const [outfitTypeId, setOutfitTypeId] = useState<OutfitTypeId>("DRESS");
  const [styleLayerId, setStyleLayerId] = useState<StyleLayerId | null>(null);
  const [forceLayerId, setForceLayerId] = useState<ForceLayerId | null>(null);
  const [intensityId, setIntensityId] = useState<IntensityId>("MID");
  const [lookRoleId, setLookRoleId] = useState<LookRoleId>("REPRESENTATIVE");
  const [compareMode, setCompareMode] = useState<CompareMode>("COMPARE");
  const [lightMode, setLightMode] = useState<LightMode>("NORMAL");

  const safeBaseAxisId = normalizeBaseAxisId(baseAxisId);

  useEffect(() => {
    if (baseAxisId !== safeBaseAxisId) {
      setBaseAxisId(safeBaseAxisId);
    }
  }, [baseAxisId, safeBaseAxisId]);

  const v2State = resolveV2State({
    baseAxisId: safeBaseAxisId,
    outfitTypeId,
    styleLayerId,
    forceLayerId,
    intensityId,
    lookRoleId,
  });

  const rawV2Prompt = formatV2Prompt(v2State);
  const compressedV2Prompt = compressV2Prompt(rawV2Prompt);

  const lightPrompt = exportLightPrompt(
    compressedV2Prompt,
    lightMode,
    outfitTypeId,
    safeBaseAxisId,
    lookRoleId
  );

  const fullV2PromptText = [
    "[POSITIVE]",
    compressedV2Prompt.positive,
    "",
    "[NEGATIVE]",
    compressedV2Prompt.negative,
  ].join("\n");

  const lightPromptText = [
    "[POSITIVE]",
    lightPrompt.positive,
    "",
    "[NEGATIVE]",
    lightPrompt.negative,
  ].join("\n");

  const diffTokens = diffPromptParts(engine.prompt, fullV2PromptText);

  const toggleSection = (key: string) => {
    setCollapsed((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSectionChange = (
    section: EngineSectionKey,
    key: string,
    value: string[]
  ) => {
    engine.updateOverride(section, key, value);
  };

  const handleVariationChange = (value: VariationUiValue) => {
    const variationMap = {
      NORMAL: "normal",
      HIGH: "high",
      HIGHEST: "highest",
    } as const;

    engine.selectVariation(variationMap[value]);
  };

  const handleResetAll = (nextPresetId?: PresetId) => {
    engine.resetAll(nextPresetId);
  };

  return (
    <div className="app-shell">
      <div className="app-main">
        <div className="left-panel">
          <div className="engine-card">
            <div className="engine-card-title">V2 ENGINE</div>

            <BaseAxisPanel
              selectedBaseAxisId={safeBaseAxisId}
              onSelectBaseAxis={setBaseAxisId}
            />

            <OutfitTypePanel
              selectedOutfitTypeId={outfitTypeId}
              onSelectOutfitType={setOutfitTypeId}
            />

            <StyleLayerPanel
              selectedStyleLayerId={styleLayerId}
              onSelectStyleLayer={setStyleLayerId}
            />

            <ForceLayerPanel
              selectedForceLayerId={forceLayerId}
              onSelectForceLayer={setForceLayerId}
            />

            <IntensityPanel
              selectedIntensityId={intensityId}
              onSelectIntensity={setIntensityId}
            />

            <div className="engine-card-sub">
              <div className="engine-card-sub-title">LOOK ROLE</div>
              <div className="chip-grid">
                {["REPRESENTATIVE", "GLAM", "INTENSITY", "CHARACTER"].map(
                  (role) => (
                    <button
                      key={role}
                      type="button"
                      className={`chip ${lookRoleId === role ? "active" : ""}`}
                      onClick={() => setLookRoleId(role as LookRoleId)}
                    >
                      {role}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="engine-card-sub">
              <div className="engine-card-sub-title">LIGHT MODE</div>
              <div className="chip-grid">
                {[
                  ["NORMAL", "Normal"],
                  ["PRESSURE", "Pressure x2"],
                  ["PRESSURE_X3", "Pressure x3"],
                  ["GLAM_PRESSURE", "Glam Pressure"],
                  ["INTENSITY_MAX", "Intensity Max"],
                  ["AUTO_OPTIMIZED", "Auto Optimized"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={`chip ${lightMode === id ? "active" : ""}`}
                    onClick={() => setLightMode(id as LightMode)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <PresetPanel
            activePreset={engine.presetId}
            onSelect={engine.selectPreset}
            isCollapsed={collapsed.preset}
            onToggle={() => toggleSection("preset")}
          />

          <SectionSelector
            title="1. BODY"
            section="body"
            values={engine.resolved.body}
            definitions={sectionOptionDefinitions.body}
            onChange={handleSectionChange}
            isCollapsed={collapsed.body}
            onToggle={() => toggleSection("body")}
          />

          <SectionSelector
            title="2. OUTFIT"
            section="outfit"
            values={engine.resolved.outfit}
            definitions={sectionOptionDefinitions.outfit}
            onChange={handleSectionChange}
            isCollapsed={collapsed.outfit}
            onToggle={() => toggleSection("outfit")}
          />

          <SectionSelector
            title="3. SCENE"
            section="scene"
            values={engine.resolved.scene}
            definitions={sectionOptionDefinitions.scene}
            onChange={handleSectionChange}
            isCollapsed={collapsed.scene}
            onToggle={() => toggleSection("scene")}
          />

          <SectionSelector
            title="4. STYLE+"
            section="stylePlus"
            values={engine.resolved.stylePlus}
            definitions={sectionOptionDefinitions.stylePlus}
            onChange={handleSectionChange}
            isCollapsed={collapsed.stylePlus}
            onToggle={() => toggleSection("stylePlus")}
          />

          <SectionSelector
            title="5. ADVANCED"
            section="advanced"
            values={engine.resolved.advanced}
            definitions={sectionOptionDefinitions.advanced}
            onChange={handleSectionChange}
            isCollapsed={collapsed.advanced}
            onToggle={() => toggleSection("advanced")}
          />
        </div>

        <div className="right-panel">
          <Toolbar
            onPrevLook={engine.prevLook}
            onNextLook={engine.nextLook}
            onSetVariationNormal={() => handleVariationChange("NORMAL")}
            onSetVariationHigh={() => handleVariationChange("HIGH")}
            onSetVariationHighest={() => handleVariationChange("HIGHEST")}
            currentVariation={engine.variationId}
            onResetOverride={engine.resetOverride}
            onResetAll={() => handleResetAll()}
          />

          <CompareModePanel mode={compareMode} onChangeMode={setCompareMode} />

          <ValueSummary
            baseAxisId={safeBaseAxisId}
            outfitTypeId={outfitTypeId}
            styleLayerId={styleLayerId}
            forceLayerId={forceLayerId}
            intensityId={intensityId}
            lookRoleId={lookRoleId}
          />

          {compareMode === "V1" && (
            <div className="engine-card">
              <div className="engine-card-title">V1 PROMPT</div>
              <PromptPanel prompt={engine.prompt} />
            </div>
          )}

          {compareMode === "V2" && (
            <div className="engine-card">
              <div className="engine-card-title">FULL V2 PROMPT</div>
              <PromptPanel prompt={fullV2PromptText} />
            </div>
          )}

          {compareMode === "LIGHT" && (
            <div className="engine-card">
              <div className="engine-card-title">LIGHT PROMPT</div>
              <PromptPanel prompt={lightPromptText} />
            </div>
          )}

          {compareMode === "COMPARE" && (
            <>
              <div className="engine-card">
                <div className="engine-card-title">V1 PROMPT</div>
                <PromptPanel prompt={engine.prompt} />
              </div>

              <div className="engine-card">
                <div className="engine-card-title">FULL V2 PROMPT</div>
                <PromptPanel prompt={fullV2PromptText} />
              </div>

              <div className="engine-card">
                <div className="engine-card-title">LIGHT PROMPT</div>
                <PromptPanel prompt={lightPromptText} />
              </div>

              <DiffViewer title="V1 / FULL V2 DIFF" tokens={diffTokens} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
