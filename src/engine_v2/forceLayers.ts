import type { ForceLayerId, V2ForceLayer } from "./types";

type ForceLayerKey = Exclude<ForceLayerId, null>;

export const forceLayers: Record<ForceLayerKey, V2ForceLayer> = {
  DOMINANCE: {
    id: "DOMINANCE",
    label: "Dominance",
    description:
      "Strong commanding presence with psychological pressure, firm posture, and controlled authority",

    body: {
      posture: ["dominant stance", "forward presence"],
      expression: ["intense gaze", "controlled authority"],
    },

    outfit: {
      styling: ["tight structured styling"],
      detail: ["sharp silhouette emphasis"],
    },

    scene: {
      environment: ["controlled space"],
      lighting: ["top-down dramatic lighting"],
    },

    stylePlus: {
      tone: ["dominant", "commanding", "intense"],
    },

    advanced: {
      emphasis: ["visual pressure", "strong presence"],
    },

    controlled: [
      "force dominance behavior",
      "make the result feel commanding, strong, and controlled",
      "preserve selected base axis identity",
    ],

    negative: [
      "weak posture",
      "passive stance",
      "soft authority",
      "unclear dominance",
    ],
  },

  SOFT_POWER: {
    id: "SOFT_POWER",
    label: "Soft Power",
    description:
      "Controlled elegance with quiet confidence, refined presence, and calm visual authority",

    body: {
      posture: ["controlled relaxed stance", "quiet confident posture"],
      expression: ["calm confidence", "soft authority"],
    },

    outfit: {
      styling: ["refined tight styling"],
      detail: ["smooth silhouette emphasis"],
    },

    scene: {
      environment: ["quiet editorial space"],
      lighting: ["soft directional lighting"],
    },

    stylePlus: {
      tone: ["calm", "refined", "quietly powerful"],
    },

    advanced: {
      emphasis: ["subtle power", "refined control"],
    },

    controlled: [
      "force soft power behavior",
      "make the result feel refined, calm, and quietly commanding",
      "preserve selected base axis identity",
    ],

    negative: [
      "aggressive dominance",
      "weak presence",
      "messy elegance",
      "uncontrolled pose",
    ],
  },
};

export function getForceLayerOrNull(
  forceLayerId: ForceLayerId | null | undefined
): V2ForceLayer | null {
  if (!forceLayerId) {
    return null;
  }

  return forceLayers[forceLayerId] ?? null;
}
