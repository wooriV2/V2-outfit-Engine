import type { BaseAxisId, V2BaseAxis } from "./types";

export const baseAxes: Record<BaseAxisId, V2BaseAxis> = {
  LATEX_SURFACE: {
    id: "LATEX_SURFACE",
    label: "Latex Surface",
    description:
      "Latex surface axis: high-gloss, elastic, pressure-driven, body-following reflective material behavior",

    body: {
      material: [
        "body-following surface pressure",
        "sculpted body contour",
        "strong waist and hip definition",
        "natural body asymmetry",
      ],
    },

    outfit: {
      material: [
        "latex garment material",
        "high-gloss latex coating",
        "skin-tight latex surface",
        "body-following latex pressure",
        "high tension material stretch",
        "taut reflective surface",
      ],
    },

    scene: {
      base: [
        "minimal industrial editorial interior",
        "concrete wall with subtle texture",
        "reflective concrete floor",
        "spatial depth",
        "background shadow separation",
      ],
      lighting: [
        "hard directional lighting",
        "focused side light",
        "controlled reflections with slight imperfection",
      ],
    },

    stylePlus: {
      visual: [
        "photorealistic editorial photography",
        "real camera rendering",
        "controlled but imperfect lighting",
      ],
    },

    advanced: {
      render: [
        "realistic latex material response",
        "imperfect gloss behavior",
        "non-uniform reflection",
        "micro surface variation",
      ],
    },

    controlled: [
      "latex surface must remain the dominant material identity",
      "preserve glossy reflective latex behavior",
      "preserve body-following latex pressure",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "matte",
      "soft fabric",
      "flat",
      "weak identity",
      "cgi latex",
      "plastic render",
      "perfect mirror gloss",
      "loose fit",
      "baggy clothing",
    ],
  },

  COATED_SURFACE: {
    id: "COATED_SURFACE",
    label: "Coated Surface",
    description:
      "Coated surface axis: wearable transparent or semi-transparent glossy coating with stable fashion-material behavior",

    body: {
      material: [
        "smooth coated body-following surface",
        "soft reflective contour",
        "subtle surface translucency",
        "clean silhouette readability",
      ],
    },

    outfit: {
      material: [
        "wearable coated fashion material",
        "clear vinyl-like glossy surface",
        "slightly translucent coated surface",
        "smooth transparent coating",
        "soft reflective gloss",
        "refractive edge highlights",
      ],
    },

    scene: {
      base: [
        "clean editorial interior",
        "smooth reflective floor",
        "subtle spatial depth",
        "controlled background separation",
      ],
      lighting: [
        "soft directional lighting",
        "clean highlight flow",
        "controlled reflective edges",
      ],
    },

    stylePlus: {
      visual: [
        "premium transparent coated fashion",
        "clean glossy editorial finish",
        "wearable reflective styling",
      ],
    },

    advanced: {
      render: [
        "realistic coated material response",
        "soft gloss variation",
        "subtle translucent highlight",
        "not a hard glass object",
      ],
    },

    controlled: [
      "coated surface must remain wearable fashion material",
      "preserve transparent coated finish",
      "avoid hard glass interpretation",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "hard glass object",
      "glass armor",
      "shattered glass",
      "unsafe sharp glass",
      "rigid crystal structure",
      "opaque heavy material",
    ],
  },

  METALLIC_SURFACE: {
    id: "METALLIC_SURFACE",
    label: "Metallic Surface",
    description:
      "Metallic surface axis: hard reflective material with cool highlights, crisp edges, and strong presence",

    body: {
      material: [
        "hard surface presence",
        "defined body contour",
        "sharp silhouette edge",
        "strong structural readability",
      ],
    },

    outfit: {
      material: [
        "metallic fashion material",
        "hard reflective surface",
        "cool-toned metallic reflection",
        "sharp metallic highlight edge",
        "structured reflective finish",
      ],
    },

    scene: {
      base: [
        "dark editorial interior",
        "architectural metallic contrast",
        "reflective hard floor",
        "strong spatial separation",
      ],
      lighting: [
        "hard directional lighting",
        "crisp highlight edge",
        "high contrast reflection",
      ],
    },

    stylePlus: {
      visual: [
        "cold premium metallic mood",
        "strong reflective authority",
        "hard fashion editorial presence",
      ],
    },

    advanced: {
      render: [
        "realistic metallic material response",
        "sharp highlight breaks",
        "cool reflection variation",
      ],
    },

    controlled: [
      "metallic surface must remain hard and reflective",
      "preserve cool-toned metallic response",
      "avoid latex-like stretch",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "soft fabric drape",
      "latex-like stretch",
      "wet liquid gloss",
      "rubbery surface",
      "matte fabric",
    ],
  },

  WET_SURFACE: {
    id: "WET_SURFACE",
    label: "Wet Surface",
    description:
      "Wet surface axis: water-like reflective layer, sensual shine, liquid highlight pooling, and slick surface behavior",

    body: {
      material: [
        "wet surface shine",
        "slick body contour",
        "highlight pooling on body line",
        "surface moisture impression",
      ],
    },

    outfit: {
      material: [
        "wet-look fashion material",
        "liquid reflective surface layer",
        "slick glossy finish",
        "surface shine variation",
        "water-like highlight pooling",
      ],
    },

    scene: {
      base: [
        "moody editorial space",
        "dark reflective floor",
        "subtle wet floor reflection",
        "cinematic spatial depth",
      ],
      lighting: [
        "directional wet highlight",
        "soft highlight pooling",
        "deep shadow separation",
      ],
    },

    stylePlus: {
      visual: [
        "sensual wet-look editorial mood",
        "liquid shine emphasis",
        "moist reflective styling",
      ],
    },

    advanced: {
      render: [
        "realistic wet surface response",
        "non-uniform liquid gloss",
        "subtle moisture highlight variation",
      ],
    },

    controlled: [
      "wet surface must remain slick and reflective",
      "preserve liquid-like shine without becoming metal",
      "avoid dry matte surface",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "dry matte surface",
      "metallic rigidity",
      "thick coating",
      "powdery fabric",
      "dusty surface",
    ],
  },

  FABRIC_TENSION: {
    id: "FABRIC_TENSION",
    label: "Fabric Tension",
    description:
      "Fabric tension axis: realistic textile stretch, tension folds, body-following cloth, and stable wearable fashion behavior",

    body: {
      material: [
        "natural body-following cloth pressure",
        "soft body contour",
        "realistic textile tension",
        "subtle fabric compression",
      ],
    },

    outfit: {
      material: [
        "stretch fabric fashion material",
        "body-following cloth",
        "fabric stretch lines",
        "tension folds",
        "soft compression",
        "realistic wearable textile surface",
      ],
    },

    scene: {
      base: [
        "clean fashion editorial space",
        "soft neutral interior",
        "realistic studio depth",
        "subtle background separation",
      ],
      lighting: [
        "soft directional lighting",
        "natural fabric shadow",
        "gentle contour highlights",
      ],
    },

    stylePlus: {
      visual: [
        "realistic fashion photography",
        "soft textile elegance",
        "wearable editorial styling",
      ],
    },

    advanced: {
      render: [
        "realistic fabric stretch response",
        "natural textile wrinkles",
        "soft compression marks",
      ],
    },

    controlled: [
      "fabric tension must remain textile-based",
      "preserve realistic stretch and folds",
      "avoid high-gloss latex behavior",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "high-gloss latex",
      "hard reflection",
      "liquid surface",
      "metallic material",
      "plastic coating",
    ],
  },

  VOID_SURFACE: {
    id: "VOID_SURFACE",
    label: "Void Surface",
    description:
      "Void surface axis: light-absorbing dark material, minimal reflection, shadow-dominant form, and negative-space presence",

    body: {
      material: [
        "shadow-dominant body contour",
        "deep black surface presence",
        "minimal reflection edge",
        "isolated silhouette clarity",
      ],
    },

    outfit: {
      material: [
        "void-black fashion material",
        "light-absorbing dark surface",
        "deep non-reflective black finish",
        "minimal reflective edge",
        "negative-space material presence",
      ],
    },

    scene: {
      base: [
        "dark abstract editorial space",
        "negative-space environment",
        "minimal black background",
        "strong subject isolation",
      ],
      lighting: [
        "narrow edge light",
        "deep shadow dominance",
        "controlled low reflection",
      ],
    },

    stylePlus: {
      visual: [
        "void minimal mood",
        "dark premium fashion presence",
        "isolated visual tension",
      ],
    },

    advanced: {
      render: [
        "realistic dark material response",
        "subtle edge reflection",
        "deep shadow rendering",
      ],
    },

    controlled: [
      "void surface must remain dark and light-absorbing",
      "preserve minimal reflection edge",
      "avoid glossy wet shine",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "bright reflection",
      "wet shine",
      "colorful clutter",
      "busy details",
      "high-gloss coating",
    ],
  },

  FLOW_SURFACE: {
    id: "FLOW_SURFACE",
    label: "Flow Surface",
    description:
      "Flow surface axis: continuous flowing material behavior, curved highlight motion, and dynamic body-line continuity",

    body: {
      material: [
        "directional body rhythm",
        "continuous body-line flow",
        "curved silhouette continuity",
        "soft dynamic contour",
      ],
    },

    outfit: {
      material: [
        "flowing fashion material",
        "smooth flowing surface behavior",
        "directional material contour",
        "continuous body-following flow",
        "soft liquid-like highlight movement",
      ],
    },

    scene: {
      base: [
        "dynamic editorial space",
        "directional spatial rhythm",
        "soft motion-oriented background",
        "flowing visual depth",
      ],
      lighting: [
        "directional lighting flow",
        "curved highlight path",
        "soft shadow movement",
      ],
    },

    stylePlus: {
      visual: [
        "flowing visual direction",
        "fluid editorial mood",
        "dynamic body-line emphasis",
      ],
    },

    advanced: {
      render: [
        "fluid tension rendering",
        "curved highlight continuity",
        "soft dynamic surface response",
      ],
    },

    controlled: [
      "flow surface must remain dynamic and continuous",
      "preserve directional material contour",
      "avoid rigid structure",
      "do not define outfit type inside base axis",
    ],

    negative: [
      "rigid structure",
      "hard edge reflection",
      "static silhouette",
      "stiff material",
      "flat directional flow",
    ],
  },
};
