import type { OutfitTypeId, V2OutfitTypeLayer } from "./types";

export const outfitTypeLayers: Record<OutfitTypeId, V2OutfitTypeLayer> = {
  DRESS: {
    id: "DRESS",
    label: "Dress",
    description: "Latex dress outfit type with short bodycon silhouette",

    outfit: {
      base: [
        "latex dress",
        "short bodycon latex dress",
        "skin-tight dress structure",
      ],
      upperStructure: [
        "structured dress upper",
        "open upper body contour",
        "deep neckline structure",
      ],
      lowerStructure: [
        "micro mini dress length",
        "very short above-knee hemline",
        "upper-thigh leg exposure",
      ],
      fit: [
        "body-hugging latex pressure fit",
        "waist-hugging silhouette",
        "hip-emphasized shape",
      ],
    },

    controlled: [
      "outfit type lock: dress",
      "preserve short latex dress structure",
      "prevent long conservative dress drift",
    ],

    negative: ["long dress", "knee-length dress", "loose dress"],
  },

  TWO_PIECE: {
    id: "TWO_PIECE",
    label: "Two Piece",
    description: "Latex two-piece outfit type with separated top and bottom",

    outfit: {
      base: [
        "latex two-piece outfit",
        "separate latex top and bottom",
        "coordinated latex set",
      ],
      upperStructure: [
        "latex crop top structure",
        "corset-like latex top",
        "open midriff separation",
      ],
      lowerStructure: [
        "high-waisted latex mini skirt",
        "short latex bottom structure",
        "upper-thigh leg exposure",
      ],
      fit: [
        "tight latex compression on both pieces",
        "waist separation clearly visible",
        "body-following latex pressure fit",
      ],
    },

    controlled: [
      "outfit type lock: two-piece",
      "preserve separated top and bottom structure",
      "preserve visible waist separation",
    ],

    negative: [
      "one-piece dress",
      "jumpsuit",
      "merged outfit structure",
      "long skirt",
    ],
  },

  THREE_PIECE: {
    id: "THREE_PIECE",
    label: "Three Piece",
    description:
      "Latex three-piece outfit type with layered coordinated fashion structure",

    outfit: {
      base: [
        "latex three-piece outfit",
        "coordinated latex top, bottom, and outer layer",
        "layered latex fashion set",
      ],
      upperStructure: [
        "structured latex top",
        "corset-like upper layer",
        "separate outer accent layer",
      ],
      lowerStructure: [
        "short latex mini skirt or fitted latex bottom",
        "upper-thigh leg exposure",
        "layered lower silhouette",
      ],
      fit: [
        "tight latex compression fit",
        "layered but body-following structure",
        "clear waist and hip contour",
      ],
    },

    controlled: [
      "outfit type lock: three-piece",
      "preserve three distinct coordinated latex pieces",
      "avoid collapsing into simple dress",
    ],

    negative: ["simple dress", "single-piece outfit", "loose layering"],
  },

  JUMPSUIT: {
    id: "JUMPSUIT",
    label: "Jumpsuit",
    description: "Latex jumpsuit outfit type with full-body compression",

    outfit: {
      base: [
        "latex jumpsuit",
        "one-piece latex bodysuit structure",
        "full-body latex compression outfit",
      ],
      upperStructure: [
        "structured latex upper torso",
        "open neckline or sculpted chest structure",
        "body-following upper compression",
      ],
      lowerStructure: [
        "full-length fitted latex legs",
        "leg-defining jumpsuit silhouette",
        "continuous lower-body latex contour",
      ],
      fit: [
        "full-body latex compression",
        "continuous waist-to-leg pressure fit",
        "sculpted full-body latex tension",
      ],
    },

    controlled: [
      "outfit type lock: jumpsuit",
      "preserve one-piece full-body latex structure",
      "preserve leg-defining compression",
    ],

    negative: ["dress", "skirt", "two-piece separation", "loose pants"],
  },

  SWIMWEAR: {
    id: "SWIMWEAR",
    label: "Swimwear",
    description: "Latex swimwear outfit type with minimal sculpted structure",

    outfit: {
      base: [
        "latex swimwear",
        "high-fashion latex swimsuit",
        "sculpted swimwear silhouette",
      ],
      upperStructure: [
        "latex swimsuit upper structure",
        "open shoulder line",
        "contour-revealing upper design",
      ],
      lowerStructure: [
        "high-cut latex swimwear bottom",
        "long leg emphasis",
        "upper-thigh exposure",
      ],
      fit: [
        "tight latex swimwear compression",
        "body-following pressure fit",
        "high-gloss latex tension surface",
      ],
    },

    controlled: [
      "outfit type lock: swimwear",
      "preserve latex swimwear identity",
      "preserve high-cut leg structure",
    ],

    negative: ["dress", "skirt", "long outfit", "covered legs"],
  },

  CORSET_SET: {
    id: "CORSET_SET",
    label: "Corset Set",
    description:
      "Latex corset set outfit type with reinforced waist compression",

    outfit: {
      base: [
        "latex corset set",
        "structured latex corset and matching bottom",
        "reinforced latex fashion set",
      ],
      upperStructure: [
        "reinforced latex corset",
        "structured corset-bra hybrid",
        "tight waist and torso compression",
      ],
      lowerStructure: [
        "matching short latex bottom",
        "mini latex lower structure",
        "upper-thigh leg exposure",
      ],
      fit: [
        "extreme waist compression",
        "corset-driven body shaping",
        "high-pressure latex wrapping",
      ],
    },

    controlled: [
      "outfit type lock: corset set",
      "preserve reinforced corset structure",
      "preserve strong waist compression",
    ],

    negative: ["plain dress", "soft corset shape", "loose waist"],
  },

  BRA_TOP_SET: {
    id: "BRA_TOP_SET",
    label: "Bra Top Set",
    description:
      "Latex bra-top set outfit type with separated upper and lower silhouette",

    outfit: {
      base: [
        "latex bra-top set",
        "latex bra-top and matching bottom",
        "separated latex fashion set",
      ],
      upperStructure: [
        "latex bra-top structure",
        "bust-framing latex upper design",
        "open upper torso silhouette",
      ],
      lowerStructure: [
        "matching latex mini bottom",
        "short latex skirt or fitted bottom",
        "upper-thigh leg exposure",
      ],
      fit: [
        "tight latex compression",
        "clear top-bottom separation",
        "body-following latex pressure",
      ],
    },

    controlled: [
      "outfit type lock: bra-top set",
      "preserve latex bra-top structure",
      "preserve separated top and bottom",
    ],

    negative: ["one-piece dress", "closed upper body", "merged silhouette"],
  },

  BANDEAU_SET: {
    id: "BANDEAU_SET",
    label: "Bandeau Set",
    description:
      "Latex bandeau set outfit type with clean strapless upper structure",

    outfit: {
      base: [
        "latex bandeau set",
        "strapless latex top and matching bottom",
        "minimal separated latex set",
      ],
      upperStructure: [
        "strapless latex bandeau top",
        "clean horizontal upper structure",
        "open shoulder line",
      ],
      lowerStructure: [
        "matching short latex bottom",
        "mini latex lower structure",
        "upper-thigh leg exposure",
      ],
      fit: [
        "tight latex bandeau compression",
        "clear waist separation",
        "smooth body-following latex pressure",
      ],
    },

    controlled: [
      "outfit type lock: bandeau set",
      "preserve strapless bandeau upper structure",
      "preserve separated outfit structure",
    ],

    negative: ["dress", "shoulder straps", "covered neckline", "long skirt"],
  },
};

export function getOutfitTypeLayer(
  outfitTypeId: OutfitTypeId | undefined
): V2OutfitTypeLayer {
  const safeOutfitTypeId = outfitTypeId || "DRESS";
  const layer = outfitTypeLayers[safeOutfitTypeId];

  if (layer) {
    return layer;
  }

  console.warn(
    `[getOutfitTypeLayer] Unknown outfitTypeId: ${safeOutfitTypeId}. Falling back to DRESS.`
  );

  return outfitTypeLayers.DRESS;
}
