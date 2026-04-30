import type { IntensityId, V2IntensityLayer } from "./types";

export const intensityLayers: Record<IntensityId, V2IntensityLayer> = {
  LOW: {
    id: "LOW",
    label: "Low",
    description:
      "Subtle, restrained expression of the selected axis and layers",

    body: {
      intensity: ["subtle body tension", "restrained pose"],
    },

    outfit: {
      intensity: ["clean styling", "minimal exaggeration"],
    },

    scene: {
      intensity: ["quiet atmosphere", "controlled simplicity"],
    },

    stylePlus: {
      intensity: ["subtle expression", "low visual pressure"],
    },

    advanced: {
      variation: ["low intensity", "stable rendering"],
    },

    controlled: ["subtle", "restrained", "stable"],
    negative: ["overdramatic", "excessive intensity"],
  },

  MID: {
    id: "MID",
    label: "Mid",
    description: "Balanced editorial expression with clear axis identity",

    body: {
      intensity: ["balanced body tension", "clear pose definition"],
    },

    outfit: {
      intensity: ["defined styling", "visible silhouette emphasis"],
    },

    scene: {
      intensity: ["editorial atmosphere", "clear visual direction"],
    },

    stylePlus: {
      intensity: ["balanced expression", "medium visual pressure"],
    },

    advanced: {
      variation: ["medium intensity", "editorial stability"],
    },

    controlled: ["balanced", "defined", "editorial"],
    negative: ["flat", "weak identity"],
  },

  HIGH: {
    id: "HIGH",
    label: "High",
    description: "Amplified expression while preserving the selected base axis",

    body: {
      intensity: ["strong body tension", "high-impact pose"],
    },

    outfit: {
      intensity: ["bold styling", "strong silhouette emphasis"],
    },

    scene: {
      intensity: ["dramatic atmosphere", "heightened visual pressure"],
    },

    stylePlus: {
      intensity: ["intense expression", "high visual pressure"],
    },

    advanced: {
      variation: ["high intensity", "amplified rendering"],
    },

    controlled: ["intense", "dramatic", "high-impact"],
    negative: ["identity drift", "overcrowded detail"],
  },

  EXTREME: {
    id: "EXTREME",
    label: "Extreme",
    description:
      "Maximum visual pressure while preserving the selected base axis",

    body: {
      intensity: [
        "maximum body tension",
        "dominant high-impact pose",
        "extreme silhouette pressure",
      ],
    },

    outfit: {
      intensity: [
        "maximum styling emphasis",
        "strongest silhouette definition",
        "high-pressure material presence",
      ],
    },

    scene: {
      intensity: [
        "maximum dramatic atmosphere",
        "extreme visual pressure",
        "high contrast editorial environment",
      ],
    },

    stylePlus: {
      intensity: [
        "maximum intensity expression",
        "extreme visual force",
        "dominant editorial impact",
      ],
    },

    advanced: {
      variation: [
        "extreme intensity",
        "maximum amplified rendering",
        "high-pressure final look",
      ],
    },

    controlled: ["extreme", "dominant", "maximum-impact"],
    negative: ["identity collapse", "uncontrolled chaos", "overcrowded detail"],
  },
};
