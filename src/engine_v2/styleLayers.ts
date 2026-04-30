import type { StyleLayerId, V2StyleLayer } from "./types";

type StyleLayerKey = Exclude<StyleLayerId, null>;

export const styleLayers: Record<StyleLayerKey, V2StyleLayer> = {
  ROYAL: {
    id: "ROYAL",
    label: "Royal",
    description:
      "Royal luxury style layer with elegant authority, composed posture, and sovereign editorial polish",

    body: {
      posture: [
        "upright regal posture",
        "composed presence",
        "elegant controlled stance",
      ],
      expression: ["calm confidence", "refined authority"],
    },

    outfit: {
      styling: ["luxury silhouette", "elegant formal styling"],
      detail: ["refined finish", "premium material read"],
    },

    scene: {
      environment: [
        "luxury editorial interior",
        "premium architectural space",
        "polished stone or marble surface",
      ],
      lighting: [
        "controlled luxury lighting",
        "soft prestige highlights",
        "directional warm key light",
      ],
    },

    stylePlus: {
      tone: ["regal", "elegant", "controlled sensuality", "sovereign polish"],
    },

    advanced: {
      polish: ["high-end editorial finish", "luxury campaign rendering"],
    },

    controlled: [
      "force royal styling behavior",
      "make the style feel elegant, composed, premium, and sovereign",
      "use upright posture, refined expression, and luxury editorial polish",
      "preserve base axis identity while adding royal authority",
    ],

    negative: [
      "casual styling",
      "cheap styling",
      "messy luxury",
      "weak authority",
      "ordinary fashion mood",
    ],
  },

  POWER: {
    id: "POWER",
    label: "Power",
    description:
      "Structured authority style layer with sharp posture, controlled dominance, and confident editorial force",

    body: {
      posture: ["sharp posture", "controlled dominant stance"],
      expression: ["direct gaze", "strong controlled expression"],
    },

    outfit: {
      styling: ["structured silhouette", "power tailoring"],
      detail: ["sharp lines", "strong outfit geometry"],
    },

    scene: {
      environment: [
        "dark architectural interior",
        "executive editorial space",
        "concrete and black reflective surfaces",
      ],
      lighting: [
        "hard directional lighting",
        "high contrast side light",
        "controlled dramatic shadow",
      ],
    },

    stylePlus: {
      tone: ["authoritative", "precise", "commanding", "power editorial"],
    },

    advanced: {
      polish: ["sharp premium rendering", "clean controlled finish"],
    },

    controlled: [
      "force power styling behavior",
      "make the style feel sharp, structured, authoritative, and controlled",
      "preserve base axis identity while adding power presence",
    ],

    negative: [
      "soft authority",
      "weak posture",
      "loose styling",
      "unclear power mood",
      "casual pose",
    ],
  },

  CHAMPAGNE: {
    id: "CHAMPAGNE",
    label: "Champagne",
    description:
      "Champagne glamour style layer with warm luxury, luminous highlights, and polished evening appeal",

    body: {
      posture: ["soft glamorous stance", "elegant curve", "relaxed confidence"],
      expression: ["glamorous calm expression", "beauty-forward presence"],
    },

    outfit: {
      styling: ["evening glam styling", "polished luxury look"],
      detail: ["subtle shimmer accents", "refined glossy finish"],
    },

    scene: {
      environment: [
        "warm luxury evening interior",
        "champagne-toned editorial lounge",
        "polished reflective floor",
        "premium background depth",
      ],
      lighting: [
        "warm side lighting",
        "luminous champagne glow",
        "soft golden highlight falloff",
      ],
    },

    stylePlus: {
      tone: ["glamorous", "luminous", "expensive", "warm elegance"],
    },

    advanced: {
      polish: ["soft glow finish", "premium evening editorial rendering"],
    },

    controlled: [
      "force champagne glamour styling behavior",
      "make the style feel warm, polished, luminous, and premium",
      "preserve base axis identity while adding elegant glamour",
    ],

    negative: [
      "flat lighting",
      "plain styling",
      "cold lifeless mood",
      "cheap party styling",
      "messy glamour",
    ],
  },

  DARK_MINIMAL: {
    id: "DARK_MINIMAL",
    label: "Dark Minimal",
    description:
      "Dark minimal style layer with reduced styling, restrained mood, and clean negative space",

    body: {
      posture: ["restrained body language", "quiet controlled stance"],
      expression: ["cold calm expression", "minimal emotion"],
    },

    outfit: {
      styling: ["minimal black styling", "clean silhouette"],
      detail: ["no unnecessary ornament", "reduced styling detail"],
    },

    scene: {
      environment: [
        "dark minimal architectural space",
        "shadowed concrete interior",
        "narrow industrial corridor",
        "clean negative space with depth",
      ],
      lighting: [
        "low controlled lighting",
        "restrained directional light",
        "hard shadow edge",
        "thin highlight strip",
      ],
    },

    stylePlus: {
      tone: ["minimal", "dark", "restrained", "cold editorial"],
    },

    advanced: {
      polish: ["clean negative space", "minimal high-end rendering"],
    },

    controlled: [
      "force dark minimal styling behavior",
      "make the style feel restrained, dark, clean, and editorial",
      "preserve base axis identity while adding minimal atmosphere",
    ],

    negative: [
      "busy details",
      "colorful clutter",
      "overdecorated styling",
      "warm glamour excess",
      "chaotic background",
    ],
  },

  NEON_NOIR: {
    id: "NEON_NOIR",
    label: "Neon Noir",
    description:
      "Neon noir style layer with cinematic darkness, colored edge light, and urban night tension",

    body: {
      posture: ["noir-inspired stance", "controlled cinematic attitude"],
      expression: ["mysterious gaze", "cool night expression"],
    },

    outfit: {
      styling: ["sleek night styling", "sharp reflective silhouette"],
      detail: ["neon edge highlight", "dark glossy finish"],
    },

    scene: {
      environment: [
        "urban night interior",
        "dark reflective hallway",
        "cinematic noir space",
      ],
      lighting: [
        "colored rim light",
        "neon edge lighting",
        "hard contrast shadow",
      ],
    },

    stylePlus: {
      tone: ["cinematic", "noir", "urban", "electric"],
    },

    advanced: {
      polish: ["cinematic night rendering", "neon reflective contrast"],
    },

    controlled: [
      "force neon noir styling behavior",
      "make the style feel cinematic, dark, electric, and urban",
      "preserve base axis identity while adding neon-noir mood",
    ],

    negative: [
      "flat daylight",
      "pastel softness",
      "plain studio",
      "weak noir mood",
    ],
  },

  LACE: {
    id: "LACE",
    label: "Lace",
    description:
      "Lace style layer with delicate ornamental contrast and refined sensual detail",

    body: {
      posture: ["soft refined pose", "delicate body line"],
      expression: ["subtle romantic expression", "controlled elegance"],
    },

    outfit: {
      styling: ["lace-inspired detail", "delicate ornamental styling"],
      detail: ["fine pattern emphasis", "refined decorative texture"],
    },

    scene: {
      environment: [
        "soft editorial interior",
        "intimate architectural space",
        "refined textured background",
      ],
      lighting: [
        "soft directional light",
        "delicate highlight falloff",
        "gentle shadow contrast",
      ],
    },

    stylePlus: {
      tone: ["delicate", "ornamental", "refined", "softly sensual"],
    },

    advanced: {
      polish: ["refined detail rendering", "soft editorial texture"],
    },

    controlled: [
      "force lace styling behavior",
      "make the style feel delicate, refined, and ornamental",
      "preserve base axis identity while adding lace-inspired refinement",
    ],

    negative: [
      "heavy armor",
      "industrial harshness",
      "messy decoration",
      "cheap lace effect",
    ],
  },

  METAL: {
    id: "METAL",
    label: "Metal",
    description:
      "Metal style layer with hard reflective accents, sharp edges, and sculptural editorial strength",

    body: {
      posture: ["sculptural stance", "strong angular posture"],
      expression: ["cold confident expression", "metallic editorial attitude"],
    },

    outfit: {
      styling: ["metallic accent styling", "sharp sculptural silhouette"],
      detail: ["hard reflective accents", "clean metal-like edge detail"],
    },

    scene: {
      environment: [
        "dark metallic interior",
        "industrial reflective space",
        "hard architectural background",
      ],
      lighting: [
        "hard metallic highlights",
        "cold directional lighting",
        "sharp reflection contrast",
      ],
    },

    stylePlus: {
      tone: ["metallic", "sharp", "sculptural", "cold power"],
    },

    advanced: {
      polish: ["hard surface editorial rendering", "sharp reflective finish"],
    },

    controlled: [
      "force metal styling behavior",
      "make the style feel sharp, sculptural, hard, and reflective",
      "preserve base axis identity while adding metallic strength",
    ],

    negative: [
      "soft fabric mood",
      "weak edges",
      "warm romantic styling",
      "messy metallic clutter",
    ],
  },

  SILK: {
    id: "SILK",
    label: "Silk",
    description:
      "Silk style layer with soft luxury, smooth flow, and elegant fabric-inspired atmosphere",

    body: {
      posture: ["soft flowing pose", "smooth elegant body line"],
      expression: ["relaxed elegance", "soft luxury expression"],
    },

    outfit: {
      styling: ["silk-inspired smooth styling", "fluid luxury silhouette"],
      detail: ["smooth highlight flow", "soft premium finish"],
    },

    scene: {
      environment: [
        "soft luxury interior",
        "quiet premium editorial space",
        "smooth neutral background",
      ],
      lighting: [
        "soft diffused directional light",
        "smooth highlight falloff",
        "gentle reflective glow",
      ],
    },

    stylePlus: {
      tone: ["silky", "smooth", "soft luxury", "fluid elegance"],
    },

    advanced: {
      polish: ["smooth luxury rendering", "soft premium editorial finish"],
    },

    controlled: [
      "force silk styling behavior",
      "make the style feel smooth, soft, fluid, and luxurious",
      "preserve base axis identity while adding silk-like elegance",
    ],

    negative: [
      "harsh industrial mood",
      "rough surface dominance",
      "stiff hard styling",
      "cheap satin effect",
    ],
  },

  VOID: {
    id: "VOID",
    label: "Void",
    description:
      "Void style layer with black negative space, isolated subject presence, and minimal darkness",

    body: {
      posture: ["isolated still presence", "quiet sculptural stance"],
      expression: ["distant calm expression", "void-like detachment"],
    },

    outfit: {
      styling: ["black minimal styling", "isolated silhouette"],
      detail: ["reduced detail", "clean dark contour"],
    },

    scene: {
      environment: [
        "deep black negative space",
        "minimal dark void environment",
        "isolated editorial stage",
      ],
      lighting: [
        "single controlled key light",
        "narrow highlight edge",
        "deep surrounding shadow",
      ],
    },

    stylePlus: {
      tone: ["void", "isolated", "minimal darkness", "silent pressure"],
    },

    advanced: {
      polish: ["minimal dark rendering", "negative-space editorial finish"],
    },

    controlled: [
      "force void styling behavior",
      "make the style feel isolated, dark, minimal, and silent",
      "preserve base axis identity while adding void-like space",
    ],

    negative: [
      "busy background",
      "colorful environment",
      "luxury clutter",
      "bright cheerful lighting",
    ],
  },
};
