import type { LookRoleId, V2LayerPatch } from "./types";

export const lookRoleLayers: Record<LookRoleId, V2LayerPatch> = {
  REPRESENTATIVE: {
    id: "REPRESENTATIVE",
    label: "Representative",
    description:
      "Representative role: clean baseline presentation with stable composition, readable fashion structure, controlled latex pressure, and clear identity",

    body: {
      tension: [
        "clean tension baseline",
        "subtle compression contour",
        "controlled latex body pressure",
        "stable but shaped silhouette",
        "clear waist definition",
        "natural hip contour",
        "baseline sensual tension preserved",
      ],
    },

    outfit: {
      upperStructure: [
        "clean structured upper design",
        "controlled open upper structure",
        "fashion-revealing upper body contour",
        "subtle bust framing",
        "clean upper silhouette readability",
      ],
      lowerStructure: [
        "clear lower-body fashion structure",
        "controlled leg-line visibility",
        "long leg readability",
        "outfit-type lower structure preserved",
      ],
      fit: [
        "tight latex compression fit",
        "body-following pressure silhouette",
        "clear waist and hip contour",
        "high tension material stretch",
        "sculpted latex fit",
        "outfit-type fit preserved",
      ],
    },

    controlled: [
      "representative role lock",
      "preserve selected outfit type",
      "preserve revealing latex fashion baseline",
      "preserve tight latex compression",
      "preserve clean waist and hip contour",
      "preserve structured upper design without glam exaggeration",
      "avoid glam exaggeration",
      "avoid intensity aggression",
      "avoid character distortion",
    ],

    negative: [
      "closed high neckline",
      "covered upper body",
      "baggy fit",
      "loose silhouette",
      "weak compression",
      "flat body contour",
      "boxy torso",
      "weak waist definition",
      "overdramatic pose",
      "aggressive stance",
      "excessive asymmetry",
      "unstable framing",
      "unclear baseline identity",
      "outfit type drift",
    ],
  },

  GLAM: {
    id: "GLAM",
    label: "Glam",
    description:
      "Glam role: beauty-forward presentation with sculpted latex pressure, elegant body-line emphasis, confident sensuality, and high-gloss fashion presence",

    body: {
      tension: [
        "sculpted body tension",
        "compressed latex tension",
        "high pressure body contour",
        "tight waist compression",
        "hip-emphasized body contour",
        "elongated leg proportion",
        "confident sensual pose",
        "strong hourglass silhouette",
      ],
    },

    outfit: {
      upperStructure: [
        "glamorous structured upper design",
        "corset-inspired upper pressure",
        "open upper body line",
        "tension-driven chest shaping",
        "bold contour-revealing upper structure",
        "bust-framing latex upper design",
      ],
      lowerStructure: [
        "glamorous lower-body fashion structure",
        "leg-line emphasis",
        "elongated leg visibility",
        "outfit-type lower structure preserved",
      ],
      fit: [
        "extreme latex compression",
        "body-hugging pressure fit",
        "waist-hugging silhouette",
        "hip-defining contour",
        "hip-to-waist contrast emphasis",
        "high tension material stretch",
        "high-gloss tension surface",
        "tight waist shaping",
      ],
    },

    controlled: [
      "glam role lock",
      "preserve selected outfit type",
      "force sexy latex body-line emphasis",
      "force structured upper body emphasis",
      "force strong waist and hip contrast",
      "force visible leg-line emphasis within selected outfit type",
      "force latex compression pressure",
      "preserve premium fashion elegance",
      "avoid conservative silhouette",
      "avoid closed upper structure",
      "avoid weak body contour",
    ],

    negative: [
      "high neckline",
      "closed chest",
      "covered legs",
      "loose fit",
      "baggy silhouette",
      "weak curve",
      "flat body shape",
      "weak waist contour",
      "weak hip contour",
      "conservative styling",
      "plain upper structure",
      "cheap glamour",
      "messy styling",
      "outfit type drift",
    ],
  },

  INTENSITY: {
    id: "INTENSITY",
    label: "Intensity",
    description:
      "Intensity role: dominant latex pressure, reinforced structure, material tension, aggressive contrast, and maximum visual force",

    body: {
      tension: [
        "strong body tension",
        "high-impact pose",
        "compressed body contour",
        "dominant silhouette pressure",
        "high-pressure latex stance",
        "strong waist and torso compression",
        "extreme latex compression",
        "visible material stretch tension",
        "high-pressure body contour",
      ],
    },

    outfit: {
      upperStructure: [
        "reinforced structured upper design",
        "compressed upper silhouette",
        "tension-driven upper structure",
        "dominant upper torso compression",
        "pressure-focused upper body contour",
      ],
      lowerStructure: [
        "strong lower-body structure visibility",
        "forceful leg stance readability",
        "outfit-type lower structure preserved",
        "directional lower silhouette pressure",
      ],
      fit: [
        "extreme latex compression",
        "high-pressure latex wrapping",
        "rigid body-following silhouette",
        "strong waist and hip compression",
        "high tension material stretch",
        "sculpted pressure fit",
      ],
      styling: [
        "tight compression latex structure",
        "body-shaping pressure system",
        "high-tension fitted silhouette",
      ],
      detail: [
        "visible latex surface tension",
        "controlled material stretch",
        "pressure-based fashion contour",
        "taut latex reflection lines",
        "structured compression seams",
      ],
    },

    scene: {
      base: [
        "compressed industrial editorial space",
        "heavy spatial pressure",
        "strong background shadow separation",
      ],
      lighting: [
        "hard directional lighting",
        "sharp side light cutting across body",
        "high contrast shadows",
        "deep shadow zones",
        "bright highlight edges",
      ],
      reflection: [
        "controlled distorted reflections",
        "subtle reflection noise",
        "imperfect reflective floor response",
      ],
    },

    stylePlus: {
      pressure: [
        "high visual pressure",
        "dominant editorial impact",
        "aggressive material tension",
        "sharp specular contrast",
      ],
    },

    advanced: {
      render: [
        "high-pressure latex rendering",
        "taut reflective surface behavior",
        "compressed material response",
        "sharp highlight breakpoints",
      ],
    },

    controlled: [
      "intensity role lock",
      "preserve selected outfit type",
      "upper structure follows intensity compression without becoming conservative",
      "preserve tight latex pressure",
      "preserve strong leg stance visibility within selected outfit type",
      "preserve body compression and silhouette force",
      "preserve structural pressure",
      "preserve visible material tension",
      "avoid soft glam behavior",
      "avoid calm representative behavior",
      "avoid narrative character behavior",
    ],

    negative: [
      "weak tension",
      "soft visual pressure",
      "passive posture",
      "flat contrast",
      "closed conservative neckline",
      "baggy fit",
      "loose material",
      "weak compression",
      "soft structure",
      "overly gentle mood",
      "outfit type drift",
    ],
  },

  CHARACTER: {
    id: "CHARACTER",
    label: "Character",
    description:
      "Character role: narrative-driven, spatially expressive, structurally distinct, and memorable while preserving latex pressure and selected outfit identity",

    body: {
      pose: [
        "twisted body orientation",
        "directional asymmetry",
        "non-neutral stance",
        "expressive posture",
      ],
      tension: [
        "character-driven body tension",
        "directional silhouette pressure",
        "latex-wrapped body contour",
        "high-pressure sculpted latex tension",
        "dramatic waist and hip contour",
      ],
    },

    outfit: {
      upperStructure: [
        "asymmetrical structured upper design",
        "unconventional upper cut",
        "cut-out upper structure",
        "tension-driven asymmetry",
        "sharp silhouette break",
        "directional upper silhouette",
        "stylized chest structure",
        "character-driven upper design",
      ],
      lowerStructure: [
        "directional lower-body structure",
        "asymmetrical lower silhouette expression",
        "character-driven lower structure variation",
        "outfit-type lower structure preserved",
      ],
      fit: [
        "extreme latex compression",
        "body-following latex contour",
        "dramatic silhouette pressure",
        "high-gloss sculpted tension",
        "high tension material stretch",
        "deconstructed body-following latex fit",
      ],
    },

    scene: {
      base: [
        "environment interaction",
        "spatial depth",
        "foreground and background separation",
        "narrative environment presence",
      ],
    },

    stylePlus: {
      tone: [
        "cinematic mood",
        "narrative tension",
        "distinct atmosphere",
        "non-editorial composition",
      ],
    },

    advanced: {
      expression: [
        "memorable character framing",
        "distinctive spatial composition",
        "expressive editorial rendering",
      ],
    },

    controlled: [
      "character role lock",
      "preserve selected outfit type",
      "upper structure follows character expression",
      "preserve character-driven structure variation",
      "preserve body-following latex tension",
      "preserve revealing fashion silhouette within selected outfit type",
      "force spatial interaction",
      "force narrative stance",
      "avoid generic editorial posing",
      "avoid glam-only composition",
      "avoid simple intensity posture",
    ],

    negative: [
      "generic pose",
      "neutral baseline result",
      "symmetrical composition",
      "flat environment",
      "pure beauty-only styling",
      "baggy fit",
      "loose silhouette",
      "random upper structure",
      "weak character silhouette",
      "plain upper structure",
      "outfit type drift",
    ],
  },
};
