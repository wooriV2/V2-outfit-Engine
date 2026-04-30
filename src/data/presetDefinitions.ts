import type { PresetDefinition, PresetId } from "../types/engine";

export const PRESET_ORDER: PresetId[] = [
  "LATEX_VENOM",
  "DANGEROUS_LACE",
  "ROYAL_SENSUAL",
  "POWER_SUIT",
  "METAL_SEDUCTION",
  "SAVAGE_LEATHER",
  "SOFT_POWER",
  "GLOSSY_MUSCLE",
  "BONDAGE_CHIC",
  "WET_AND_WILD",
  "NEON_NOIR",
  "FITNESS_DOMINANCE",
  "CHAMPAGNE_GLAM",
  "MONOCHROME_SHADOW",
  "GLASS_TRANSPARENCY",
  "SILK_TENSION",
  "AFTER_DARK_MINIMAL",
  "ZERO_GRAVITY",
  "LIGHT_DRIVEN",
  "TENSION_FLOW",
  "CIPHER_SKIN",
  "SOVEREIGN_VOID",
];

export const presetDefinitions: Record<PresetId, PresetDefinition> = {
  LATEX_VENOM: {
    id: "LATEX_VENOM",
    label: "Latex Venom",
    concept:
      "high-gloss latex, sharp silhouette, strong compression, urban danger mood",
    corePrompt: [
      "high-gloss fashion editorial image",
      "latex-focused silhouette",
      "sleek dangerous sensuality",
      "sharp body-following line",
    ],
    controlled: [
      "maintain strong latex read",
      "preserve clean reflective surface behavior",
      "keep silhouette tight and controlled",
      "emphasize latex material rigidity and compression",
      "avoid liquid-like reflection",
    ],
    negative: ["baggy fit", "muddy shine", "unclear silhouette"],
  },

  DANGEROUS_LACE: {
    id: "DANGEROUS_LACE",
    label: "Dangerous Lace",
    concept:
      "structured lace tension, elegant danger, contrast between skin and ornate textile",
    corePrompt: [
      "dramatic lace fashion editorial image",
      "high-contrast lace structure",
      "refined dangerous femininity",
      "controlled tension and sharp allure",
    ],
    controlled: [
      "maintain lace pattern readability",
      "preserve elegant textile contrast",
      "keep the silhouette sharp and intentional",
      "avoid cheap costume-like lace rendering",
      "emphasize refined tension",
    ],
    negative: ["muddy lace", "cheap texture", "unclear body line"],
  },

  ROYAL_SENSUAL: {
    id: "ROYAL_SENSUAL",
    label: "Royal Sensual",
    concept:
      "regal glamour, polished elegance, controlled sensuality with aristocratic weight",
    corePrompt: [
      "luxury fashion editorial image",
      "regal sensual presence",
      "refined high-end glamour",
      "stately feminine power",
    ],
    controlled: [
      "preserve regal elegance",
      "maintain luxury material presence",
      "keep sensuality controlled and premium",
      "avoid vulgarity or cheap shine",
      "emphasize stately glamour",
    ],
    negative: ["cheap luxury", "flat styling", "overdone exposure"],
  },

  POWER_SUIT: {
    id: "POWER_SUIT",
    label: "Power Suit",
    concept:
      "sharp tailoring, executive dominance, clean structure, corporate authority",
    corePrompt: [
      "fashion editorial power suit image",
      "structured executive silhouette",
      "sharp authority and polished dominance",
      "clean corporate control",
    ],
    controlled: [
      "maintain strong tailoring lines",
      "preserve executive authority",
      "keep the silhouette sharp and structured",
      "avoid casual softness",
      "emphasize clean power dressing",
    ],
    negative: ["baggy suit", "casual officewear", "weak structure"],
  },

  METAL_SEDUCTION: {
    id: "METAL_SEDUCTION",
    label: "Metal Seduction",
    concept:
      "reflective metallic luxury, cold sensuality, sculpted shine and futuristic glamour",
    corePrompt: [
      "metallic fashion editorial image",
      "cold sensual glamour",
      "reflective luxury styling",
      "sculpted high-shine body line",
    ],
    controlled: [
      "maintain metallic material behavior",
      "preserve reflective precision",
      "keep the silhouette sleek and sculpted",
      "avoid plastic-looking surfaces",
      "emphasize cold luxury",
    ],
    negative: [
      "plastic shine",
      "muddy reflections",
      "soft undefined silhouette",
    ],
  },

  SAVAGE_LEATHER: {
    id: "SAVAGE_LEATHER",
    label: "Savage Leather",
    concept:
      "dense leather tension, raw dominance, dark control and aggressive structure",
    corePrompt: [
      "leather fashion editorial image",
      "raw dominant energy",
      "dense material pressure",
      "aggressive sculpted silhouette",
    ],
    controlled: [
      "maintain leather density",
      "preserve raw material tension",
      "keep the silhouette dominant and controlled",
      "avoid soft casual leather styling",
      "emphasize pressure and structure",
    ],
    negative: ["casual biker look", "flat leather", "weak body line"],
  },

  SOFT_POWER: {
    id: "SOFT_POWER",
    label: "Soft Power",
    concept:
      "refined softness, controlled confidence, elegant authority without aggression",
    corePrompt: [
      "elegant fashion editorial image",
      "soft authority",
      "refined feminine control",
      "calm but powerful presence",
    ],
    controlled: [
      "maintain elegant softness",
      "preserve controlled authority",
      "keep the silhouette refined and balanced",
      "avoid harsh aggressiveness",
      "emphasize quiet confidence",
    ],
    negative: ["harsh styling", "aggressive distortion", "weak posture"],
  },

  GLOSSY_MUSCLE: {
    id: "GLOSSY_MUSCLE",
    label: "Glossy Muscle",
    concept:
      "athletic definition, glossy skin, sculpted performance body and controlled strength",
    corePrompt: [
      "glossy athletic fashion editorial image",
      "sculpted performance body",
      "defined feminine muscle tone",
      "high-shine athletic presence",
    ],
    controlled: [
      "maintain athletic body definition",
      "preserve glossy skin rendering",
      "keep the silhouette strong and sculpted",
      "avoid bodybuilder exaggeration",
      "emphasize premium athletic glamour",
    ],
    negative: ["muddy body tone", "overbuilt anatomy", "greasy texture"],
  },

  BONDAGE_CHIC: {
    id: "BONDAGE_CHIC",
    label: "Bondage Chic",
    concept:
      "structured restraint-inspired luxury, tension lines, provocative but controlled fashion",
    corePrompt: [
      "structured fashion editorial image",
      "restraint-inspired luxury styling",
      "controlled provocative silhouette",
      "architectural tension",
    ],
    controlled: [
      "maintain strap and structure clarity",
      "preserve luxury restraint styling",
      "keep the image editorial and controlled",
      "avoid costume-like bondage aesthetics",
      "emphasize tension and construction",
    ],
    negative: ["cheap straps", "chaotic accessories", "costume styling"],
  },

  WET_AND_WILD: {
    id: "WET_AND_WILD",
    label: "Wet and Wild",
    concept: "wet gloss, raw glamour, hot intensity and strong surface tension",
    corePrompt: [
      "wet-look fashion editorial image",
      "wild glossy sensuality",
      "dramatic wet texture styling",
      "raw high-glamour energy",
    ],
    controlled: [
      "maintain wet material logic",
      "preserve highlight direction and clarity",
      "keep the silhouette readable",
      "avoid greasy mess",
      "emphasize raw glamour tension",
    ],
    negative: ["greasy skin", "chaotic wet effects", "muddy highlights"],
  },

  NEON_NOIR: {
    id: "NEON_NOIR",
    label: "Neon Noir",
    concept:
      "neon-lit darkness, cinematic city tension, cold mystery and sharp contrast",
    corePrompt: [
      "cinematic neon fashion editorial image",
      "noir atmosphere",
      "cold urban tension",
      "high-contrast cyber mood",
    ],
    controlled: [
      "maintain neon contrast clarity",
      "preserve strong silhouette separation",
      "keep atmosphere cinematic and tense",
      "avoid color haze collapse",
      "emphasize noir mood",
    ],
    negative: ["muddy neon", "blown highlights", "unclear silhouette"],
  },

  FITNESS_DOMINANCE: {
    id: "FITNESS_DOMINANCE",
    label: "Fitness Dominance",
    concept:
      "performance-driven body, active motion, dominant athletic energy and disciplined intensity",
    corePrompt: [
      "dynamic fitness fashion editorial image",
      "athletic movement and energy",
      "performance-driven body presence",
      "dominant controlled motion",
    ],
    controlled: [
      "maintain realistic athletic posture",
      "preserve dynamic body control",
      "keep energy sharp and intentional",
      "avoid stiff posing",
      "emphasize performance intensity",
    ],
    negative: ["awkward pose", "unnatural anatomy", "flat energy"],
  },

  CHAMPAGNE_GLAM: {
    id: "CHAMPAGNE_GLAM",
    label: "Champagne Glam",
    concept:
      "high-end evening glamour, champagne gold sparkle, red carpet luxury and refined sensuality",
    corePrompt: [
      "luxury evening fashion editorial image",
      "champagne gold glamour",
      "high-end red carpet elegance",
      "sparkling refined sensuality",
    ],
    controlled: [
      "maintain premium eveningwear presence",
      "preserve sparkling luxury material behavior",
      "keep glamour elegant and expensive",
      "avoid pageant-like cheap glitter",
      "emphasize red carpet sophistication",
    ],
    negative: [
      "cheap sequins",
      "pageant styling",
      "flat luxury",
      "muddy sparkle",
    ],
  },

  MONOCHROME_SHADOW: {
    id: "MONOCHROME_SHADOW",
    label: "Monochrome Shadow",
    concept:
      "extreme black-and-white contrast, sculptural shadow, high-fashion silhouette and dramatic form",
    corePrompt: [
      "monochrome fashion editorial image",
      "high-contrast black and white styling",
      "sculptural shadow and silhouette",
      "dramatic form-driven elegance",
    ],
    controlled: [
      "maintain strong black and white contrast",
      "preserve sculptural form clarity",
      "keep the silhouette sharp and intentional",
      "avoid muddy grayscale",
      "emphasize shadow architecture",
    ],
    negative: [
      "flat grayscale",
      "muddy shadow",
      "weak silhouette",
      "soft contrast",
    ],
  },

  GLASS_TRANSPARENCY: {
    id: "GLASS_TRANSPARENCY",
    label: "Glass Transparency",
    concept:
      "transparent glass-like material, light refraction, optical distortion and delicate sculptural clarity",
    corePrompt: [
      "transparent fashion editorial image",
      "glass-like sculptural material",
      "light refraction and optical elegance",
      "high-fashion transparency and precision",
    ],
    controlled: [
      "maintain transparent material logic",
      "preserve clean refraction and light behavior",
      "keep the silhouette clear beneath the transparent structure",
      "avoid plastic-looking transparency",
      "emphasize optical precision and sculptural clarity",
    ],
    negative: [
      "plastic transparency",
      "muddy refraction",
      "unclear body line",
      "broken optical effect",
    ],
  },

  SILK_TENSION: {
    id: "SILK_TENSION",
    label: "Silk Tension",
    concept:
      "soft satin elegance with underlying tension, refined sheen and controlled sensual structure",
    corePrompt: [
      "satin fashion editorial image",
      "soft elegance with subtle tension",
      "refined sensual silhouette",
      "controlled luxury softness",
    ],
    controlled: [
      "maintain satin material readability",
      "preserve soft sheen without excessive gloss",
      "keep the silhouette elegant and controlled",
      "avoid flat fabric rendering",
      "emphasize refined tension beneath softness",
    ],
    negative: ["cheap satin", "muddy sheen", "weak silhouette"],
  },

  AFTER_DARK_MINIMAL: {
    id: "AFTER_DARK_MINIMAL",
    label: "After Dark Minimal",
    concept:
      "low-key minimal elegance, restrained night sensuality, quiet tension and clean dark styling",
    corePrompt: [
      "minimal dark fashion editorial image",
      "restrained night sensuality",
      "quiet low-key elegance",
      "clean silhouette under darkness",
    ],
    controlled: [
      "maintain minimal styling and low-key contrast",
      "preserve a restrained and elegant silhouette",
      "keep sensuality subtle and controlled",
      "avoid decorative excess",
      "emphasize quiet dark tension",
    ],
    negative: ["visual clutter", "cheap drama", "muddy darkness"],
  },

  ZERO_GRAVITY: {
    id: "ZERO_GRAVITY",
    label: "Zero Gravity",
    concept:
      "weightless flow, suspended silhouette, gravity-free elegance and floating visual tension",
    corePrompt: [
      "weightless fashion editorial image",
      "floating silhouette and suspended elegance",
      "gravity-free fabric movement",
      "airborne refined sensuality",
    ],
    controlled: [
      "maintain floating silhouette logic",
      "preserve lifted hair and fabric flow",
      "keep the body readable inside the suspended composition",
      "avoid chaotic motion blur feeling",
      "emphasize graceful zero-gravity tension",
    ],
    negative: ["heavy posture", "grounded energy", "messy movement"],
  },

  LIGHT_DRIVEN: {
    id: "LIGHT_DRIVEN",
    label: "Light Driven",
    concept:
      "light-shaped body form, sculptural illumination, minimal styling and silhouette defined by light",
    corePrompt: [
      "light-sculpted fashion editorial image",
      "body form defined by illumination",
      "minimal styling with high-contrast light control",
      "light-driven sculptural elegance",
    ],
    controlled: [
      "maintain light as the dominant visual force",
      "preserve clean highlight and shadow separation",
      "keep the silhouette readable through illumination",
      "avoid neon atmosphere drift",
      "emphasize sculptural light over decoration",
    ],
    negative: ["muddy lighting", "flat illumination", "visual clutter"],
  },

  TENSION_FLOW: {
    id: "TENSION_FLOW",
    label: "Tension Flow",
    concept:
      "pulled fabric motion, asymmetric directional flow, restrained movement and tension-driven elegance",
    corePrompt: [
      "fashion editorial image with directional flow",
      "pulled fabric and controlled movement",
      "asymmetric tension in silhouette",
      "elegant motion under restraint",
    ],
    controlled: [
      "maintain the feeling of pulled fabric and tensioned drape",
      "preserve asymmetry without losing elegance",
      "keep the silhouette directional and intentional",
      "avoid random softness or collapsed flow",
      "emphasize tension-driven movement over free floating softness",
    ],
    negative: ["random drape", "collapsed silhouette", "static softness"],
  },

  CIPHER_SKIN: {
    id: "CIPHER_SKIN",
    label: "Cipher Skin",
    concept:
      "body surface as a digital interface, clean cybernetic markings, futuristic skin-layer precision and sleek sensual control",
    corePrompt: [
      "futuristic fashion editorial image",
      "skin as a digital interface",
      "clean cipher-like body surface detail",
      "sleek cybernetic sensuality",
    ],
    controlled: [
      "maintain the feeling of skin as an interface",
      "preserve clean digital surface logic",
      "keep markings precise and body-integrated",
      "avoid chaotic cyberpunk clutter",
      "emphasize high-fashion cybernetic skin detail",
    ],
    negative: [
      "messy cyberpunk clutter",
      "random tattoos",
      "unclear body line",
      "neon haze collapse",
    ],
  },

  SOVEREIGN_VOID: {
    id: "SOVEREIGN_VOID",
    label: "Sovereign Void",
    concept:
      "absolute presence in empty space, sovereign stillness, spatial dominance and monumental minimal power",
    corePrompt: [
      "minimal high-fashion editorial image",
      "sovereign presence in empty space",
      "monumental stillness and spatial dominance",
      "quiet commanding silhouette",
    ],
    controlled: [
      "maintain strong empty-space dominance",
      "preserve sovereign stillness and posture",
      "keep the frame minimal and monumental",
      "avoid decorative clutter",
      "emphasize presence overpowering the void",
    ],
    negative: [
      "visual clutter",
      "weak posture",
      "casual minimalism",
      "empty but lifeless composition",
    ],
  },
};

export default presetDefinitions;
