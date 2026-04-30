import type { EngineOverrideState, PresetId } from "../types/engine";

export const VARIATION_ORDER = ["normal", "high", "highest"] as const;
export type VariationId = (typeof VARIATION_ORDER)[number];

type PresetVariationMap = Record<
  PresetId,
  Record<VariationId, EngineOverrideState | undefined>
>;

const makeControlledVariation = (
  highControlled: string[],
  highestControlled: string[]
): Record<VariationId, EngineOverrideState | undefined> => ({
  normal: undefined,

  high: {
    controlled: highControlled,
    advanced: {
      variationLevel: ["VARIATION LEVEL 2"],
    },
  },

  highest: {
    controlled: highestControlled,
    advanced: {
      variationLevel: ["VARIATION LEVEL 3"],
    },
  },
});

const variationOverrides: PresetVariationMap = {
  LATEX_VENOM: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain strong latex read",
      "increase reflective clarity and material tension",
      "keep silhouette tight and controlled",
      "enhance glossy editorial pressure without changing the look",
    ],
    [
      "preserve original look role and identity",
      "maximize latex readability and reflective precision",
      "push stronger highlight tension and surface control",
      "sharpen silhouette pressure without changing the look",
      "maintain aggressive but controlled high-fashion latex energy",
    ]
  ),

  DANGEROUS_LACE: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain lace pattern readability",
      "increase separation between lace texture and skin contrast",
      "keep the silhouette elegant and intentional",
      "enhance refined tension without losing delicacy",
    ],
    [
      "preserve original look role and identity",
      "maximize lace pattern clarity and edge precision",
      "push stronger contrast between texture and skin while staying refined",
      "keep the silhouette elegant, sharp, and controlled",
      "maintain dramatic lace tension without turning costume-like",
    ]
  ),

  ROYAL_SENSUAL: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain regal posture and premium polish",
      "increase luxury surface clarity and graceful authority",
      "keep glamour controlled and elevated",
      "enhance stately sensual tension without breaking elegance",
    ],
    [
      "preserve original look role and identity",
      "maximize regal polish and luxury material presence",
      "push stronger stately glamour and controlled authority",
      "keep the silhouette refined, poised, and premium",
      "maintain royal sensuality without becoming loud or vulgar",
    ]
  ),

  POWER_SUIT: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain sharp tailoring lines and clean structure",
      "increase shoulder and waist definition",
      "keep the silhouette fitted, authoritative, and controlled",
      "enhance executive presence without softening the look",
    ],
    [
      "preserve original look role and identity",
      "maximize tailoring sharpness and structural clarity",
      "push stronger shoulder-waist contrast and authority",
      "keep the silhouette powerful, fitted, and uncompromised",
      "maintain dominant executive energy without changing the look",
    ]
  ),

  METAL_SEDUCTION: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain metallic material readability and crisp reflection",
      "increase reflective separation and sculpted shine",
      "keep the silhouette sleek, cold, and luxurious",
      "enhance polished metallic tension without plastic softness",
    ],
    [
      "preserve original look role and identity",
      "maximize metallic clarity and controlled reflective impact",
      "push stronger chrome-like highlight definition",
      "keep the silhouette sculpted, premium, and high-fashion",
      "maintain cold luxurious metallic pressure without breaking material logic",
    ]
  ),

  SAVAGE_LEATHER: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain leather density and body-following tension",
      "increase edge clarity and material pressure",
      "keep the silhouette assertive and controlled",
      "enhance dominant leather presence without going casual",
    ],
    [
      "preserve original look role and identity",
      "maximize leather density and tension clarity",
      "push stronger material pressure and silhouette dominance",
      "keep the silhouette sharp, fitted, and uncompromising",
      "maintain aggressive leather authority without losing editorial control",
    ]
  ),

  SOFT_POWER: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain soft authority and refined confidence",
      "increase polish and silhouette clarity",
      "keep power elegant rather than harsh",
      "enhance controlled executive softness without weakening the look",
    ],
    [
      "preserve original look role and identity",
      "maximize refined confidence and polished authority",
      "push stronger elegant power while keeping softness intact",
      "keep the silhouette poised, clean, and intentional",
      "maintain graceful executive control without becoming aggressive",
    ]
  ),

  GLOSSY_MUSCLE: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain athletic body definition and clean muscle separation",
      "increase glossy clarity and performance presence",
      "keep the silhouette strong, healthy, and controlled",
      "enhance sculpted athletic pressure without exaggeration",
    ],
    [
      "preserve original look role and identity",
      "maximize muscle definition and premium gloss readability",
      "push stronger performance-driven body presence",
      "keep the silhouette sculpted, athletic, and intentional",
      "maintain high-impact fitness editorial energy without distortion",
    ]
  ),

  BONDAGE_CHIC: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain structural strap clarity and controlled tension",
      "increase premium restraint-inspired construction read",
      "keep the silhouette intentional, clean, and architectural",
      "enhance provocative structure without accessory chaos",
    ],
    [
      "preserve original look role and identity",
      "maximize structural strap precision and tension clarity",
      "push stronger luxury restraint energy",
      "keep the silhouette sharp, premium, and highly controlled",
      "maintain bondage-inspired fashion tension without costume confusion",
    ]
  ),

  WET_AND_WILD: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain wet material logic and highlight direction",
      "increase gloss clarity and raw glamour control",
      "keep the silhouette readable and intentional",
      "enhance wet-look tension without turning messy or greasy",
    ],
    [
      "preserve original look role and identity",
      "maximize wet highlight precision and material readability",
      "push stronger raw glamour while keeping the image controlled",
      "keep the silhouette sharp, glossy, and deliberate",
      "maintain intense wet-look impact without chaotic spill",
    ]
  ),

  NEON_NOIR: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain noir silhouette readability under neon lighting",
      "increase separation between subject and atmosphere",
      "keep the mood cinematic, tense, and controlled",
      "enhance neon contrast without losing structure",
    ],
    [
      "preserve original look role and identity",
      "maximize noir silhouette separation and cinematic pressure",
      "push stronger neon contrast while preserving subject clarity",
      "keep the frame tense, sharp, and atmospheric",
      "maintain high-impact neon noir energy without color haze collapse",
    ]
  ),

  FITNESS_DOMINANCE: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain motion energy and realistic athletic posture",
      "increase body-line clarity and performance focus",
      "keep the silhouette dynamic, clean, and controlled",
      "enhance athletic intensity without stiffness",
    ],
    [
      "preserve original look role and identity",
      "maximize motion clarity and strong athletic presence",
      "push stronger performance tension and body control",
      "keep the silhouette dynamic, precise, and powerful",
      "maintain dominant fitness energy without unnatural posing",
    ]
  ),

  CHAMPAGNE_GLAM: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain premium eveningwear presence and elegant champagne glamour",
      "increase sparkle clarity and luxury material separation",
      "keep glamour expensive, refined, and controlled",
      "enhance editorial tension without losing warm red-carpet elegance",
    ],
    [
      "preserve original look role and identity",
      "maximize luxury sparkle precision and premium eveningwear presence",
      "push stronger cinematic glamour and silhouette definition",
      "keep the image elegant, expensive, and unmistakably high-fashion",
      "maintain champagne glamour without pageant glitter or cheap styling",
    ]
  ),

  MONOCHROME_SHADOW: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain strong monochrome contrast and sculptural shadow clarity",
      "increase subject separation inside the dark tonal range",
      "keep the silhouette minimal, sharp, and intentional",
      "enhance dramatic shadow architecture without muddy grayscale",
    ],
    [
      "preserve original look role and identity",
      "maximize monochrome contrast and shadow precision",
      "push stronger sculptural darkness and silhouette definition",
      "keep the frame minimal, severe, and high-fashion",
      "maintain black-and-white authority without flat grayscale collapse",
    ]
  ),

  GLASS_TRANSPARENCY: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain transparent optical logic and clean refraction behavior",
      "increase light separation and silhouette readability beneath the transparent structure",
      "keep the image sculptural, elegant, and controlled",
      "enhance editorial glass tension without plastic-looking softness",
    ],
    [
      "preserve original look role and identity",
      "maximize optical precision and controlled refraction clarity",
      "push stronger sculptural glass tension and highlight definition",
      "keep the silhouette readable, premium, and high-fashion",
      "maintain transparent material logic without drifting into chrome or plastic",
    ]
  ),

  SILK_TENSION: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain soft fabric tension and silhouette flow",
      "increase subtle sheen clarity without turning glossy",
      "keep the silhouette elegant and controlled",
      "enhance refined softness with underlying tension",
    ],
    [
      "preserve original look role and identity",
      "maximize satin-like material clarity and controlled sheen",
      "push stronger silhouette tension without stiffness",
      "keep the image elegant, soft, and precise",
      "maintain high-end soft tension without gloss overload",
    ]
  ),

  AFTER_DARK_MINIMAL: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain minimal styling and low-key lighting balance",
      "increase subtle contrast and silhouette clarity",
      "keep the image restrained and controlled",
      "enhance quiet tension without adding visual noise",
    ],
    [
      "preserve original look role and identity",
      "maximize low-key contrast and silhouette precision",
      "push stronger minimal tension and controlled darkness",
      "keep the image clean, sharp, and restrained",
      "maintain minimal aesthetic without drifting into emptiness",
    ]
  ),

  ZERO_GRAVITY: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain floating silhouette and gravity-free fabric behavior",
      "increase airy separation between body, hair, and fabric flow",
      "keep the image elegant, suspended, and controlled",
      "enhance lift and weightlessness without chaotic motion",
    ],
    [
      "preserve original look role and identity",
      "maximize floating illusion and suspended silhouette clarity",
      "push stronger weightless flow in hair and fabric",
      "keep the image clean, sculptural, and atmospheric",
      "maintain zero-gravity elegance without losing body readability",
    ]
  ),

  LIGHT_DRIVEN: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain light-shaped silhouette and clean body highlight placement",
      "increase separation between illuminated form and shadow areas",
      "keep the image restrained, sculptural, and controlled",
      "enhance light-driven body definition without adding visual clutter",
    ],
    [
      "preserve original look role and identity",
      "maximize light sculpting and illuminated silhouette precision",
      "push stronger contrast between lit planes and shadow planes",
      "keep the frame minimal, sharp, and high-fashion",
      "maintain light as the dominant visual force without drifting into neon mood",
    ]
  ),

  TENSION_FLOW: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain the feeling of pulled fabric and controlled directional flow",
      "increase tension readability through silhouette and drape interaction",
      "keep the image elegant, asymmetrical, and intentional",
      "enhance the balance between softness and restraint without looking static",
    ],
    [
      "preserve original look role and identity",
      "maximize the contrast between flow and tension across the silhouette",
      "push stronger directional pull in fabric and body line",
      "keep the image sharp, sculptural, and controlled",
      "maintain asymmetrical tension without drifting into random movement or collapse",
    ]
  ),

  CIPHER_SKIN: makeControlledVariation(
    [
      "preserve original look identity",
      "apply subtle cipher-like markings only on skin",
      "keep markings minimal, non-readable, and body-integrated",

      "no UI elements, no text, no background graphics",
    ],
    [
      "preserve identity",
      "slightly enhance skin-integrated markings",

      "no UI, no text, no external artifacts",
    ]
  ),

  SOVEREIGN_VOID: makeControlledVariation(
    [
      "preserve original look role and identity",
      "maintain sovereign stillness and empty-space dominance",
      "make the subject feel monumental rather than glamorous",
      "keep outfit, jewelry, and material detail suppressed so posture and scale dominate",
      "increase spatial authority through clean silhouette, low angle, and controlled void-like composition",
    ],
    [
      "preserve original look role and identity",
      "maximize the feeling that the subject dominates the empty space through stillness alone",
      "push monumental scale, isolation, and commanding silhouette without adding decoration",
      "keep the image severe, quiet, spacious, and high-fashion",
      "maintain sovereign void identity without drifting into champagne glam, soft power, or simple minimal dress photography",
    ]
  ),
};

export function getVariationOverride(
  presetId: PresetId,
  variationId?: VariationId | null
): EngineOverrideState | undefined {
  if (!variationId) {
    return undefined;
  }

  return variationOverrides[presetId]?.[variationId];
}

export default variationOverrides;
