import type { SectionOptionDefinitionMap } from "../types/engine";

export const sectionOptionDefinitions: SectionOptionDefinitionMap = {
  body: [
    {
      key: "hairStyle",
      label: "Hair Style",
      options: ["LONG STRAIGHT", "LONG WAVE", "PONYTAIL", "BOB", "SHORT CUT"],
    },
    {
      key: "hairColor",
      label: "Hair Color",
      options: ["BLACK", "MIDNIGHT BLACK", "BROWN", "BLONDE", "RED"],
    },
    {
      key: "skinTone",
      label: "Skin Tone",
      options: ["WARM", "NEUTRAL", "FAIR", "TAN", "DEEP"],
    },
    {
      key: "bodyType",
      label: "Body Type",
      options: [
        "CURVY",
        "SLIM CURVY",
        "ATHLETIC CURVY",
        "BALANCED CURVY",
        "SOFT CURVY",
      ],
    },
    {
      key: "bustSize",
      label: "Bust Size",
      options: ["SMALL", "MEDIUM", "FULL", "VERY FULL"],
    },
    {
      key: "bustShape",
      label: "Bust Shape",
      options: ["NATURAL", "SOFT", "ROUND", "SCULPTED"],
    },
    {
      key: "legLength",
      label: "Leg Length",
      options: ["LONG LEGS", "VERY LONG", "BALANCED"],
    },
    {
      key: "ethnicity",
      label: "Ethnicity",
      options: ["EAST ASIAN", "LATINA", "EASTERN EUROPEAN", "MIXED"],
    },
    {
      key: "waist",
      label: "Waist",
      options: ["DEFINED", "VERY DEFINED", "DEFINED WAIST", "SOFT DEFINED"],
    },
    {
      key: "hips",
      label: "Hips",
      options: ["SLIM", "CURVY HIPS", "BALANCED HIPS", "FULL HIPS"],
    },
    {
      key: "muscleTone",
      label: "Muscle Tone",
      options: ["SOFT", "LIGHT TONED", "TONED", "ATHLETIC"],
    },
    {
      key: "bodyEmphasis",
      label: "Body Emphasis",
      options: [
        "BALANCED",
        "BUST FOCUS",
        "WAIST FOCUS",
        "HIP FOCUS",
        "LEG FOCUS",
      ],
    },
  ],

  outfit: [
    {
      key: "outfitType",
      label: "Outfit Type",
      options: [
        "ONE PIECE",
        "TWO PIECE",
        "THREE PIECE",
        "JUMPSUIT",
        "SWIMWEAR",
      ],
    },
    {
      key: "silhouette",
      label: "Silhouette",
      options: ["SLIM", "BODYCON", "STRUCTURED", "FLOWY"],
    },
    {
      key: "structure",
      label: "Structure",
      options: ["SOFT", "STANDARD", "STRUCTURED"],
    },
    {
      key: "length",
      label: "Length",
      options: ["MINI", "MIDI", "MAXI"],
    },
    {
      key: "top",
      label: "Top",
      options: ["CORSET", "BRA TOP", "HALTER TOP", "SHIRT", "NONE"],
    },
    {
      key: "bottom",
      label: "Bottom",
      options: ["PANTS", "MINI SKIRT", "SHORTS", "LEGGINGS", "NONE"],
    },
    {
      key: "outer",
      label: "Outer",
      options: ["BLAZER", "COAT", "CARDIGAN", "NONE"],
    },
    {
      key: "material",
      label: "Material",
      options: [
        "LATEX",
        "LEATHER",
        "SATIN",
        "CHROME",
        "STRETCH FABRIC",
        "SOFT FABRIC",
      ],
    },
    {
      key: "finish",
      label: "Finish",
      options: ["GLOSSY", "MATTE", "CLEAN", "SOFT SHEEN", "REFLECTIVE"],
    },
    {
      key: "exposureLevel",
      label: "Exposure Level",
      options: ["CLOSED", "SUBTLE", "DEEP", "EXTREME"],
    },
    {
      key: "cleavageLevel",
      label: "Cleavage Level",
      options: [
        "NONE",
        "MODEST CLEAVAGE",
        "SHALLOW CLEAVAGE",
        "MODERATE CLEAVAGE",
        "DEEP CLEAVAGE",
        "EXTREME CLEAVAGE",
      ],
    },
    {
      key: "slitLevel",
      label: "Slit Level",
      options: [
        "NONE",
        "HEMLINE NOTCH",
        "STANDARD SLIT",
        "MID SLIT",
        "UPPER THIGH SLIT",
        "HIP SLIT",
      ],
    },
    {
      key: "sheerLevel",
      label: "Sheer Level",
      options: ["NONE", "LIGHT", "MEDIUM", "HIGH"],
    },
    {
      key: "tensionLevel",
      label: "Tension Level",
      options: ["SOFT", "FITTED", "TIGHT", "EXTREME"],
    },
    {
      key: "mood",
      label: "Mood",
      options: [
        "GLAM",
        "ELEGANT",
        "SPORTY",
        "ROMANTIC",
        "AVANT-GARDE",
        "FUTURISTIC",
      ],
    },
    {
      key: "color",
      label: "Color",
      options: ["BLACK", "WHITE", "SILVER", "RED", "NUDE"],
    },
    {
      key: "footwear",
      label: "Footwear",
      options: ["HEELS", "BOOTS", "SANDALS", "NONE"],
    },
    {
      key: "accessory",
      label: "Accessory",
      options: ["CHOKER", "EARRINGS", "GLASSES", "NONE"],
    },
  ],

  scene: [
    {
      key: "location",
      label: "Location",
      options: ["STUDIO", "INDOOR", "OUTDOOR", "RUNWAY"],
    },
    {
      key: "background",
      label: "Background",
      options: ["NONE", "MINIMAL", "TEXTURED", "CITY", "NATURE"],
    },
    {
      key: "pose",
      label: "Pose",
      options: ["STANDING", "WALKING", "SEATED", "LEANING"],
    },
    {
      key: "lighting",
      label: "Lighting",
      options: ["SOFT", "LOW KEY", "CINEMATIC", "EDITORIAL CLEAN"],
    },
  ],

  stylePlus: [
    {
      key: "styleMode",
      label: "Style Mode",
      options: ["CINEMATIC", "EDITORIAL", "LUXURY", "DRAMATIC"],
    },
    {
      key: "angle",
      label: "Angle",
      options: ["FRONT", "3/4 VIEW", "SIDE"],
    },
    {
      key: "framing",
      label: "Framing",
      options: ["FULL BODY", "3/4 BODY", "MID SHOT", "CLOSE UP"],
    },
    {
      key: "lens",
      label: "Lens",
      options: ["85MM", "50MM", "35MM"],
    },
    {
      key: "cameraHeight",
      label: "Camera Height",
      options: ["LOW ANGLE", "EYE LEVEL", "HIGH ANGLE"],
    },
    {
      key: "expression",
      label: "Expression",
      options: ["SENSUAL", "CONFIDENT", "CALM", "SOFT"],
    },
    {
      key: "polish",
      label: "Polish",
      options: ["GLOSSY", "HIGH SHINE", "CLEAN", "SOFT"],
    },
  ],

  advanced: [
    {
      key: "engineMode",
      label: "Engine Mode",
      options: ["ON", "OFF"],
    },
    {
      key: "variation",
      label: "Variation",
      options: ["NORMAL", "LOW", "HIGH"],
    },
    {
      key: "footwearControl",
      label: "Footwear Control",
      options: ["FORCE HEELS", "AUTO", "NONE"],
    },
    {
      key: "transition",
      label: "Transition",
      options: ["SMOOTH TRANSITION", "STANDARD", "SHARP"],
    },
    {
      key: "variationLevel",
      label: "Variation Level",
      options: ["VARIATION LEVEL 1", "VARIATION LEVEL 2", "VARIATION LEVEL 3"],
    },
    {
      key: "glossLevel",
      label: "Gloss Level",
      options: ["LOW", "NORMAL", "HIGH", "ULTRA"],
    },
    {
      key: "seam",
      label: "Seam",
      options: ["SEAMLESS", "DEFINED", "NONE"],
    },
    {
      key: "cleanliness",
      label: "Cleanliness",
      options: ["CLEAN", "STANDARD", "RAW"],
    },
    {
      key: "layering",
      label: "Layering",
      options: ["OPEN", "CLOSED", "MINIMAL"],
    },
    {
      key: "jewelry",
      label: "Jewelry",
      options: ["EARRINGS", "MINIMAL", "NONE"],
    },
    {
      key: "faceFinish",
      label: "Face Finish",
      options: ["NATURAL", "POLISHED", "SOFT"],
    },
    {
      key: "skinFinish",
      label: "Skin Finish",
      options: ["GLOSSY", "NATURAL", "SOFT SHEEN"],
    },
  ],
};
