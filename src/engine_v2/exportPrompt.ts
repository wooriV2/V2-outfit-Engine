import type { FormattedV2Prompt } from "./formatV2Prompt";
import type { BaseAxisId, LookRoleId, OutfitTypeId } from "./types";

export type LightMode =
  | "NORMAL"
  | "PRESSURE"
  | "PRESSURE_X3"
  | "GLAM_PRESSURE"
  | "INTENSITY_MAX"
  | "AUTO_OPTIMIZED";

/* ---------------- BASE AXIS MATERIAL ---------------- */

const BASE_AXIS_MATERIAL: Record<BaseAxisId, string[]> = {
  LATEX_SURFACE: [
    "latex garment material",
    "high-gloss latex coating",
    "skin-tight latex surface",
    "body-following latex pressure",
    "taut reflective surface",
  ],

  COATED_SURFACE: [
    "wearable coated fashion material",
    "clear vinyl-like glossy surface",
    "slightly translucent coated surface",
    "smooth transparent coating",
    "soft reflective gloss",
  ],

  METALLIC_SURFACE: [
    "metallic fashion material",
    "hard reflective surface",
    "cool-toned metallic reflection",
    "sharp metallic highlight edge",
    "structured reflective finish",
  ],

  WET_SURFACE: [
    "wet-look fashion material",
    "liquid reflective surface layer",
    "slick glossy finish",
    "surface shine variation",
    "water-like highlight pooling",
  ],

  FABRIC_TENSION: [
    "stretch fabric fashion material",
    "body-following cloth",
    "fabric stretch lines",
    "tension folds",
    "soft compression",
  ],

  VOID_SURFACE: [
    "void-black fashion material",
    "light-absorbing dark surface",
    "deep non-reflective black finish",
    "minimal reflective edge",
    "negative-space material presence",
  ],

  FLOW_SURFACE: [
    "flowing fashion material",
    "smooth flowing surface behavior",
    "directional material contour",
    "continuous body-following flow",
    "soft liquid-like highlight movement",
  ],
};

/* ---------------- MATERIAL CLEAN ---------------- */

const MATERIAL_CONFLICT_KEYWORDS = [
  "latex",
  "glass",
  "vinyl",
  "coated",
  "metal",
  "metallic",
  "wet",
  "liquid",
  "fabric",
  "cloth",
  "silk",
  "lace",
  "rubber",
  "plastic",
  "leather",
  "satin",
  "velvet",
  "denim",
];

function removeMaterialConflicts(
  items: string[],
  baseAxisId: BaseAxisId
): string[] {
  const allowed = BASE_AXIS_MATERIAL[baseAxisId].join(", ").toLowerCase();

  return items.filter((item) => {
    const lower = item.toLowerCase();
    const hasMaterialWord = MATERIAL_CONFLICT_KEYWORDS.some((keyword) =>
      lower.includes(keyword)
    );

    if (!hasMaterialWord) return true;

    return MATERIAL_CONFLICT_KEYWORDS.some(
      (keyword) => lower.includes(keyword) && allowed.includes(keyword)
    );
  });
}

/* ---------------- OUTFIT REQUIRED ---------------- */

const OUTFIT_TYPE_REQUIRED: Record<OutfitTypeId, string[]> = {
  DRESS: ["dress outfit", "short bodycon silhouette"],

  TWO_PIECE: [
    "two-piece outfit",
    "separate top and bottom",
    "short-length bottom",
    "upper-thigh silhouette",
    "leg-exposing lower structure",
    "mini skirt leaning lower design",
    "possible shorts or brief-style variation",
  ],

  THREE_PIECE: [
    "three-piece outfit",
    "coordinated top, bottom, and outer layer",
    "layered fashion set",
  ],

  JUMPSUIT: [
    "jumpsuit outfit",
    "one-piece bodysuit structure",
    "full-body fitted outfit",
  ],

  SWIMWEAR: [
    "swimwear outfit",
    "high-fashion swimsuit structure",
    "sculpted swimwear silhouette",
  ],

  CORSET_SET: [
    "corset set",
    "structured corset and matching bottom",
    "reinforced fashion set",
  ],

  BRA_TOP_SET: [
    "bra-top set",
    "bra-top and matching bottom",
    "separated fashion set",
  ],

  BANDEAU_SET: [
    "bandeau set",
    "strapless top and matching bottom",
    "minimal separated set",
  ],
};

const TWO_PIECE_DISTRIBUTION_GUIDE = [
  "mini skirt tendency",
  "short skirt-like lower silhouette",
  "occasional shorts variation",
  "rare brief-style lower variation",
];

const TWO_PIECE_TOP_VARIATION_POOL = [
  "crop top structure",
  "bandeau top structure",
  "bra-top structure",
  "corset-style top structure",
];

const LENGTH_CONTROL_NEGATIVE = [
  "full-length pants",
  "tight leggings",
  "full-length bottom",
  "long leg covering bottom",
];

/* ---------------- OUTFIT CONFLICTS ---------------- */

const OUTFIT_CONFLICTS: Record<OutfitTypeId, string[]> = {
  DRESS: [
    "two-piece",
    "separate top and bottom",
    "three-piece",
    "jumpsuit",
    "bodysuit",
    "swimwear",
    "corset set",
    "bra-top set",
    "bandeau set",
  ],

  TWO_PIECE: [
    "dress outfit",
    "short bodycon dress",
    "one-piece dress",
    "jumpsuit",
    "bodysuit",
    "merged outfit structure",
    "full-length pants",
    "tight leggings",
    "full-length bottom",
    "long leg covering bottom",
    "long skirt",
  ],

  THREE_PIECE: [
    "dress outfit",
    "short bodycon dress",
    "one-piece dress",
    "jumpsuit",
    "bodysuit",
    "merged outfit structure",
  ],

  JUMPSUIT: [
    "dress outfit",
    "two-piece",
    "separate top and bottom",
    "mini skirt",
    "skirt",
  ],

  SWIMWEAR: [
    "dress outfit",
    "jumpsuit",
    "two-piece outfit",
    "mini skirt",
    "skirt",
  ],

  CORSET_SET: ["dress outfit", "jumpsuit", "bodysuit", "one-piece dress"],
  BRA_TOP_SET: ["dress outfit", "jumpsuit", "bodysuit", "one-piece dress"],
  BANDEAU_SET: ["dress outfit", "jumpsuit", "bodysuit", "one-piece dress"],
};

function removeOutfitConflicts(
  items: string[],
  outfitTypeId: OutfitTypeId
): string[] {
  const conflicts = OUTFIT_CONFLICTS[outfitTypeId];
  return items.filter((item) => !includesAny(item, conflicts));
}

/* ---------------- MODE BOOST ---------------- */

const PRESSURE_X2_BOOST = [
  "strong surface compression",
  "high tension stretched surface",
  "body-contouring pressure",
];

const PRESSURE_X3_BOOST = [
  "extreme surface compression",
  "visibly stretched material under tension",
  "compressed into body contours",
  "pressure-induced surface deformation",
  "strong waist and hip compression",
];

const GLAM_PRESSURE_BOOST = [
  "premium high-gloss fashion",
  "sculpted waist and hip contour",
  "elegant body-line emphasis",
  "controlled compression",
  "sharp glossy highlight lines",
];

const INTENSITY_MAX_BOOST = [
  "maximum visual pressure",
  "aggressive material tension",
  "hard pressure-driven silhouette",
  "deep crushed shadow contrast",
];

function getModeBoost(mode: LightMode): string[] {
  if (mode === "PRESSURE") return PRESSURE_X2_BOOST;
  if (mode === "PRESSURE_X3") return PRESSURE_X3_BOOST;
  if (mode === "GLAM_PRESSURE") return GLAM_PRESSURE_BOOST;
  if (mode === "INTENSITY_MAX") return INTENSITY_MAX_BOOST;

  return [];
}

/* ---------------- PRESSURE NORMALIZATION ---------------- */

const PRESSURE_KEYWORDS = [
  "pressure",
  "compression",
  "compressed",
  "tension",
  "stretched",
  "deformation",
  "dominant",
  "aggressive",
  "hard pressure",
  "high-pressure",
  "visual pressure",
];

const MATERIAL_PRESSURE_KEYWORDS = [
  "body-following latex pressure",
  "body-following surface pressure",
  "body-contouring pressure",
  "soft compression",
];

const PRESSURE_LIMIT_BY_MODE: Record<LightMode, number> = {
  NORMAL: 1,
  PRESSURE: 3,
  PRESSURE_X3: 4,
  GLAM_PRESSURE: 2,
  INTENSITY_MAX: 4,
  AUTO_OPTIMIZED: 2,
};

const PRESSURE_LIMIT_BY_ROLE: Record<LookRoleId, number> = {
  REPRESENTATIVE: 1,
  GLAM: 2,
  INTENSITY: 4,
  CHARACTER: 2,
};

function isPressureItem(item: string): boolean {
  return includesAny(item, PRESSURE_KEYWORDS);
}

function isMaterialPressureItem(item: string): boolean {
  return includesAny(item, MATERIAL_PRESSURE_KEYWORDS);
}

function normalizePressureItems(
  items: string[],
  mode: LightMode,
  lookRoleId: LookRoleId
): string[] {
  const modeLimit = PRESSURE_LIMIT_BY_MODE[mode];
  const roleLimit = PRESSURE_LIMIT_BY_ROLE[lookRoleId];
  const limit = Math.min(modeLimit, roleLimit);

  let pressureCount = 0;

  return items.filter((item) => {
    if (!isPressureItem(item)) return true;
    if (pressureCount >= limit) return false;

    pressureCount += 1;
    return true;
  });
}

function prepareItemsForPressureNormalization(
  items: string[],
  mode: LightMode,
  lookRoleId: LookRoleId
): string[] {
  if (!(mode === "PRESSURE_X3" && lookRoleId === "INTENSITY")) return items;

  const nonMaterialPressure = items.filter(
    (item) => !isMaterialPressureItem(item)
  );
  const materialPressure = items.filter((item) => isMaterialPressureItem(item));

  return [...nonMaterialPressure, ...materialPressure];
}

/* ---------------- LOOK ROLE POSITIVE / NEGATIVE ---------------- */

const LOOK_ROLE_POSITIVE: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "balanced composition",
    "clean silhouette readability",
    "neutral stable posture",
    "full-body readability",
    "calm expression",
    "controlled editorial lighting",
    "simple iconic presentation",
  ],

  GLAM: [
    "sculpted waist and hip contour",
    "enhanced body curve emphasis",
    "smooth highlight flow",
    "attractive pose flow",
    "elegant hip tilt",
    "luxury editorial presence",
    "soft glamorous body-line rhythm",
  ],

  INTENSITY: [
    "strong visual pressure",
    "hard directional lighting",
    "deep shadow separation",
    "high contrast body definition",
    "firm powerful stance",
    "compressed silhouette tension",
    "dominant high-pressure presence",
  ],

  CHARACTER: [
    "environment interaction",
    "asymmetrical pose",
    "narrative mood lighting",
    "cinematic spatial depth",
    "directional body flow",
    "off-center composition",
    "distinctive character presence",
  ],
};

const LOOK_ROLE_NEGATIVE: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "overdramatic pose",
    "aggressive stance",
    "excessive asymmetry",
    "unstable framing",
    "glam exaggeration",
    "character scene drift",
  ],

  GLAM: [
    "harsh industrial dominance",
    "aggressive pressure",
    "rigid power stance",
    "flat body line",
    "boxy silhouette",
    "unattractive pose flow",
  ],

  INTENSITY: [
    "soft glam lighting",
    "passive posture",
    "weak tension",
    "low contrast",
    "gentle beauty-only styling",
    "flat visual pressure",
  ],

  CHARACTER: [
    "generic model pose",
    "neutral baseline result",
    "centered static pose",
    "flat environment",
    "pure beauty-only styling",
    "catalog framing",
  ],
};

/* ---------------- LOOK ROLE FORBID RULES ---------------- */

const LOOK_ROLE_FORBID_POSITIVE: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "asymmetrical pose",
    "off-center composition",
    "off-center environmental framing",
    "narrative mood lighting",
    "cinematic spatial distortion",
    "slightly low camera angle",
    "strong visual pressure",
    "dominant high-pressure presence",
    "aggressive material tension",
    "extreme surface compression",
  ],

  GLAM: [
    "firm powerful stance",
    "firm full-body stance framing",
    "strong visual pressure",
    "dominant high-pressure presence",
    "aggressive material tension",
    "hard pressure-driven silhouette",
    "deep crushed shadow contrast",
    "maximum visual pressure",
  ],

  INTENSITY: [
    "soft glamorous body-line rhythm",
    "luxury editorial presence",
    "elegant hip tilt",
    "smooth highlight flow",
    "attractive pose flow",
    "soft diffused lighting",
    "gentle romantic framing",
    "environment interaction",
    "cinematic spatial depth",
    "subject placed within surrounding space",
    "spatial storytelling frame",
  ],

  CHARACTER: [
    "full-body centered framing",
    "straight-on camera angle",
    "stable eye-level perspective",
    "simple iconic presentation",
    "neutral stable posture",
    "centered static pose",
    "passport-like framing",
  ],
};

/* ---------------- LOOK ROLE CAMERA / FRAMING ---------------- */

const LOOK_ROLE_CAMERA: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "full-body centered framing",
    "straight-on camera angle",
    "stable eye-level perspective",
    "clear full silhouette view",
  ],

  GLAM: [
    "three-quarter angled camera perspective",
    "full-body fashion framing",
    "subtle telephoto compression emphasizing body curves",
    "flattering vertical fashion framing",
  ],

  INTENSITY: [
    "slightly low camera angle",
    "controlled dramatic camera presence",
    "high contrast dramatic framing",
    "firm full-body stance framing",
  ],

  CHARACTER: [
    "off-center environmental framing",
    "cinematic composition",
    "subject placed within surrounding space",
    "spatial storytelling frame",
  ],
};

const LOOK_ROLE_CAMERA_NEGATIVE: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "low angle exaggeration",
    "extreme close-up",
    "cropped body",
    "tilted camera",
  ],

  GLAM: [
    "flat catalog camera",
    "awkward wide angle",
    "unflattering crop",
    "rigid straight-on stiffness",
    "perfectly centered composition",
    "strict symmetry",
    "passport-like framing",
    "waist-to-thigh crop",
    "mid-distance body crop",
  ],

  INTENSITY: [
    "soft portrait framing",
    "weak camera presence",
    "flat eye-level catalog shot",
    "gentle romantic framing",
    "extreme perspective exaggeration",
  ],

  CHARACTER: [
    "plain studio-only framing",
    "centered passport-like framing",
    "empty background",
    "no environmental context",
  ],
};

/* ---------------- LOOK ROLE LENS SYSTEM ---------------- */

const LOOK_ROLE_LENS: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "85mm portrait lens",
    "natural perspective compression",
    "undistorted full-body proportion",
  ],

  GLAM: [
    "85mm fashion lens",
    "natural telephoto compression",
    "curve-emphasizing full-body perspective",
  ],

  INTENSITY: [
    "50mm standard lens",
    "controlled perspective",
    "forward body presence",
  ],

  CHARACTER: [
    "35mm wide lens",
    "environment-inclusive perspective",
    "cinematic spatial distortion",
  ],
};

const LOOK_ROLE_LENS_NEGATIVE: Record<LookRoleId, string[]> = {
  REPRESENTATIVE: [
    "wide angle distortion",
    "fisheye effect",
    "telephoto flattening",
  ],

  GLAM: ["wide distortion", "fisheye effect", "flat lens compression"],

  INTENSITY: [
    "telephoto flattening",
    "weak perspective",
    "distant compressed lens",
    "strong perspective exaggeration",
  ],

  CHARACTER: [
    "tight portrait crop",
    "isolated subject framing",
    "flat telephoto compression",
  ],
};

const LOOK_ROLE_OUTPUT_LIMIT: Record<LookRoleId, number> = {
  REPRESENTATIVE: 25,
  GLAM: 26,
  INTENSITY: 26,
  CHARACTER: 28,
};

/* ---------------- AUTO OPTIMIZED ---------------- */

const SCENE_PRIORITY = [
  "industrial",
  "concrete",
  "reflective floor",
  "depth",
  "shadow",
  "directional lighting",
  "cinematic",
  "editorial atmosphere",
  "clear visual direction",
];

const AUTO_OUTPUT_LIMIT_BY_ROLE: Record<LookRoleId, number> = {
  REPRESENTATIVE: 16,
  GLAM: 17,
  INTENSITY: 16,
  CHARACTER: 18,
};

const AUTO_ROLE_KEEP_COUNT: Record<LookRoleId, number> = {
  REPRESENTATIVE: 4,
  GLAM: 4,
  INTENSITY: 4,
  CHARACTER: 4,
};

const AUTO_CAMERA_KEEP_COUNT: Record<LookRoleId, number> = {
  REPRESENTATIVE: 2,
  GLAM: 2,
  INTENSITY: 2,
  CHARACTER: 2,
};

const AUTO_LENS_KEEP_COUNT: Record<LookRoleId, number> = {
  REPRESENTATIVE: 2,
  GLAM: 2,
  INTENSITY: 2,
  CHARACTER: 2,
};

const AUTO_BODY_KEEP_COUNT: Record<LookRoleId, number> = {
  REPRESENTATIVE: 1,
  GLAM: 1,
  INTENSITY: 2,
  CHARACTER: 1,
};

const AUTO_OUTFIT_KEEP_COUNT: Record<OutfitTypeId, number> = {
  DRESS: 2,
  TWO_PIECE: 4,
  THREE_PIECE: 3,
  JUMPSUIT: 3,
  SWIMWEAR: 3,
  CORSET_SET: 3,
  BRA_TOP_SET: 3,
  BANDEAU_SET: 3,
};

const AUTO_MATERIAL_KEEP_COUNT: Record<BaseAxisId, number> = {
  LATEX_SURFACE: 3,
  COATED_SURFACE: 3,
  METALLIC_SURFACE: 3,
  WET_SURFACE: 3,
  FABRIC_TENSION: 3,
  VOID_SURFACE: 3,
  FLOW_SURFACE: 3,
};

const AUTO_MODE_KEEP_COUNT: Record<LightMode, number> = {
  NORMAL: 0,
  PRESSURE: 2,
  PRESSURE_X3: 3,
  GLAM_PRESSURE: 3,
  INTENSITY_MAX: 3,
  AUTO_OPTIMIZED: 0,
};

const AUTO_SCENE_KEEP_COUNT: Record<LookRoleId, number> = {
  REPRESENTATIVE: 1,
  GLAM: 1,
  INTENSITY: 1,
  CHARACTER: 3,
};

/* ---------------- UTIL ---------------- */

function split(text: string): string[] {
  return text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function unique(items: string[]): string[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    const key = item.toLowerCase();
    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
}

function includesAny(item: string, keywords: string[]): boolean {
  const lower = item.toLowerCase();
  return keywords.some((keyword) => lower.includes(keyword));
}

function extractSection(text: string, section: string): string[] {
  const regex = new RegExp(`\\[${section}\\]([\\s\\S]*?)(?=\\n\\[|$)`);
  const match = text.match(regex);

  if (!match) return [];

  return split(match[1]);
}

function prioritize(items: string[], rules: string[]): string[] {
  const priority = items.filter((item) => includesAny(item, rules));
  const rest = items.filter((item) => !includesAny(item, rules));

  return unique([...priority, ...rest]);
}

function pick(items: string[], count: number): string[] {
  return unique(items).slice(0, count);
}

function getOutfitDistributionGuide(outfitTypeId: OutfitTypeId): string[] {
  return outfitTypeId === "TWO_PIECE" ? TWO_PIECE_DISTRIBUTION_GUIDE : [];
}

function getTopVariation(outfitTypeId: OutfitTypeId): string[] {
  if (outfitTypeId !== "TWO_PIECE") return [];

  const selected =
    TWO_PIECE_TOP_VARIATION_POOL[
      Math.floor(Math.random() * TWO_PIECE_TOP_VARIATION_POOL.length)
    ];

  return [selected];
}

/* ---------------- ROLE PROTECTION ---------------- */

function protectRoleConflicts(
  items: string[],
  lookRoleId: LookRoleId
): string[] {
  const forbidden = LOOK_ROLE_FORBID_POSITIVE[lookRoleId];

  let protectedItems = items.filter((item) => !includesAny(item, forbidden));

  if (lookRoleId === "GLAM") {
    protectedItems = protectedItems.filter(
      (item) =>
        !includesAny(item, [
          "mid-distance framing focused on waist-to-thigh region",
          "waist-to-thigh",
          "close-up",
          "body crop",
        ])
    );
  }

  if (lookRoleId === "INTENSITY") {
    const hasPressure = protectedItems.some((item) =>
      includesAny(item, ["pressure", "compression", "compressed", "tension"])
    );

    if (hasPressure) {
      protectedItems = protectedItems.filter(
        (item) =>
          !includesAny(item, [
            "slight perspective exaggeration",
            "strong perspective presence",
            "perspective exaggeration",
            "wide distortion",
            "fisheye",
            "cinematic spatial depth",
            "environment interaction",
            "subject placed within surrounding space",
            "spatial storytelling frame",
          ])
      );
    }
  }

  return protectedItems;
}

function compressNegative(
  text: string,
  outfitTypeId: OutfitTypeId,
  baseAxisId: BaseAxisId,
  lookRoleId: LookRoleId
): string {
  const raw = split(text);
  const noOutfitConflict = removeOutfitConflicts(raw, outfitTypeId);
  const noMaterialConflict = removeMaterialConflicts(
    noOutfitConflict,
    baseAxisId
  );

  const lengthControl =
    outfitTypeId === "TWO_PIECE" ? LENGTH_CONTROL_NEGATIVE : [];

  const roleNegative = LOOK_ROLE_NEGATIVE[lookRoleId];
  const cameraNegative = LOOK_ROLE_CAMERA_NEGATIVE[lookRoleId];
  const lensNegative = LOOK_ROLE_LENS_NEGATIVE[lookRoleId];

  return unique([
    ...lengthControl,
    ...roleNegative,
    ...cameraNegative,
    ...lensNegative,
    ...noMaterialConflict,
  ])
    .slice(0, 34)
    .join(", ");
}

/* ---------------- AUTO OPTIMIZED ADVANCED ---------------- */

function autoOptimizeByPriority(params: {
  roleItems: string[];
  cameraItems: string[];
  lensItems: string[];
  outfitItems: string[];
  distributionItems: string[];
  topVariationItems: string[];
  materialItems: string[];
  modeItems: string[];
  bodyItems: string[];
  sceneItems: string[];
  mode: LightMode;
  lookRoleId: LookRoleId;
  outfitTypeId: OutfitTypeId;
  baseAxisId: BaseAxisId;
}): string[] {
  const {
    roleItems,
    cameraItems,
    lensItems,
    outfitItems,
    distributionItems,
    topVariationItems,
    materialItems,
    modeItems,
    bodyItems,
    sceneItems,
    mode,
    lookRoleId,
    outfitTypeId,
    baseAxisId,
  } = params;

  const role = pick(roleItems, AUTO_ROLE_KEEP_COUNT[lookRoleId]);
  const camera = pick(cameraItems, AUTO_CAMERA_KEEP_COUNT[lookRoleId]);
  const lens = pick(lensItems, AUTO_LENS_KEEP_COUNT[lookRoleId]);
  const outfit = pick(outfitItems, AUTO_OUTFIT_KEEP_COUNT[outfitTypeId]);

  let distribution: string[] = [];

  if (outfitTypeId === "TWO_PIECE") {
    const base = pick(distributionItems, 2);

    const extraPool = [
      "mini skirt tendency",
      "short skirt-like lower silhouette",
      "occasional shorts variation",
      "rare brief-style lower variation",
    ];

    const extra = extraPool[Math.floor(Math.random() * extraPool.length)];

    distribution = unique([...base, extra]);
  }

  const topVariation =
    outfitTypeId === "TWO_PIECE" ? pick(topVariationItems, 1) : [];

  const material = pick(materialItems, AUTO_MATERIAL_KEEP_COUNT[baseAxisId]);
  const modeBoost = pick(modeItems, AUTO_MODE_KEEP_COUNT[mode]);
  const body = pick(bodyItems, AUTO_BODY_KEEP_COUNT[lookRoleId]);
  const scene = pick(sceneItems, AUTO_SCENE_KEEP_COUNT[lookRoleId]);

  const merged = unique([
    ...role,
    ...camera,
    ...lens,
    ...outfit,
    ...distribution,
    ...topVariation,
    ...material,
    ...modeBoost,
    ...body,
    ...scene,
  ]);

  const roleProtected = protectRoleConflicts(merged, lookRoleId);

  const pressureNormalized = normalizePressureItems(
    roleProtected,
    "AUTO_OPTIMIZED",
    lookRoleId
  );

  return unique(pressureNormalized).slice(
    0,
    AUTO_OUTPUT_LIMIT_BY_ROLE[lookRoleId]
  );
}

/* ---------------- EXPORT ---------------- */

export function exportLightPrompt(
  prompt: FormattedV2Prompt,
  mode: LightMode = "NORMAL",
  outfitTypeId: OutfitTypeId = "DRESS",
  baseAxisId: BaseAxisId = "LATEX_SURFACE",
  lookRoleId: LookRoleId = "REPRESENTATIVE"
): FormattedV2Prompt {
  const positive = prompt.positive;

  const material = BASE_AXIS_MATERIAL[baseAxisId];
  const outfit = OUTFIT_TYPE_REQUIRED[outfitTypeId];
  const distribution = getOutfitDistributionGuide(outfitTypeId);
  const topVariation = getTopVariation(outfitTypeId);

  const rawBody = removeMaterialConflicts(
    extractSection(positive, "BODY"),
    baseAxisId
  );

  const rawScene = extractSection(positive, "SCENE");

  const scene = pick(prioritize(rawScene, SCENE_PRIORITY), 5);
  const body = pick(rawBody, 3);
  const modeBoost = getModeBoost(mode);
  const rolePositive = LOOK_ROLE_POSITIVE[lookRoleId];
  const cameraPositive = LOOK_ROLE_CAMERA[lookRoleId];
  const lensPositive = LOOK_ROLE_LENS[lookRoleId];

  const baseItems = unique([
    ...rolePositive,
    ...cameraPositive,
    ...lensPositive,
    ...outfit,
    ...distribution,
    ...topVariation,
    ...material,
    ...modeBoost,
    ...body,
    ...scene,
  ]);

  const roleProtectedItems = protectRoleConflicts(baseItems, lookRoleId);

  const orderedForPressure = prepareItemsForPressureNormalization(
    roleProtectedItems,
    mode,
    lookRoleId
  );

  const pressureNormalizedItems = normalizePressureItems(
    orderedForPressure,
    mode,
    lookRoleId
  );

  const finalItems =
    mode === "AUTO_OPTIMIZED"
      ? autoOptimizeByPriority({
          roleItems: rolePositive,
          cameraItems: cameraPositive,
          lensItems: lensPositive,
          outfitItems: outfit,
          distributionItems: distribution,
          topVariationItems: topVariation,
          materialItems: material,
          modeItems: modeBoost,
          bodyItems: body,
          sceneItems: scene,
          mode,
          lookRoleId,
          outfitTypeId,
          baseAxisId,
        })
      : pressureNormalizedItems.slice(0, LOOK_ROLE_OUTPUT_LIMIT[lookRoleId]);

  return {
    positive: finalItems.join(", "),
    negative: compressNegative(
      prompt.negative,
      outfitTypeId,
      baseAxisId,
      lookRoleId
    ),
  };
}
