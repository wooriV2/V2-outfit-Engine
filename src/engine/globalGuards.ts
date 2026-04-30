import type { PresetId } from "../types/engine";

export const GLOBAL_NEGATIVE_GUARDS: string[] = [
  "avoid readable text, labels, captions, logos, UI overlays, or version tags",
  "avoid unintended preset blending or drifting into another preset identity",
  "avoid random visual noise, accidental artifacts, messy details, or unclear material logic",
  "avoid changing the selected look role",
  "avoid changing body, outfit, scene, style, or advanced structure outside the resolved engine state",
];

export const LOOK_ROLE_GUARDS: Record<0 | 1 | 2 | 3, string[]> = {
  0: [
    "Look0 must remain the representative baseline of the selected preset",
    "keep the result clean, balanced, stable, and identity-defining",
  ],

  1: [
    "Look1 must remain the glam expression of the selected preset",
    "increase attractiveness and polish without changing the preset identity",
  ],

  2: [
    "Look2 must remain the intensity expression of the selected preset",
    "increase tension, contrast, pressure, or force without changing the look role",
  ],

  3: [
    "Look3 must remain the character expression of the selected preset",
    "make the result distinctive and memorable while staying inside the preset boundary",
  ],
};

export const PRESET_GUARDS: Record<PresetId, string[]> = {
  LATEX_VENOM: [
    "preserve glossy latex pressure as the main identity",
    "avoid drifting into wet skin, metal, or glass transparency",
  ],

  DANGEROUS_LACE: [
    "preserve dangerous lace texture and textile tension",
    "avoid becoming generic evening lace or champagne glamour",
  ],

  ROYAL_SENSUAL: [
    "preserve regal sensual authority and premium elegance",
    "avoid cheap glamour, excessive exposure, or casual styling",
  ],

  POWER_SUIT: [
    "preserve tailored social power and structured authority",
    "avoid drifting into dress glamour or soft casual styling",
  ],

  METAL_SEDUCTION: [
    "preserve cold metallic reflection and sculpted shine",
    "avoid drifting into glass transparency or soft fabric glamour",
  ],

  SAVAGE_LEATHER: [
    "preserve raw leather dominance and material pressure",
    "avoid becoming polished power suit or generic black dress",
  ],

  SOFT_POWER: [
    "preserve quiet refined authority and controlled softness",
    "avoid becoming weak, casual, or overly aggressive",
  ],

  GLOSSY_MUSCLE: [
    "preserve glossy sculpted body and athletic definition",
    "avoid becoming generic fitness action or wet glamour",
  ],

  BONDAGE_CHIC: [
    "preserve structured restraint fashion and clean tension",
    "avoid costume-like bondage, chaotic straps, or savage leather drift",
  ],

  WET_AND_WILD: [
    "preserve wet raw glamour and controlled wet-look surface",
    "avoid latex, greasy skin, or sporty aqua mood",
  ],

  NEON_NOIR: [
    "preserve neon urban darkness and cinematic noir tension",
    "avoid bright pop mood, skin-interface drift, or generic cyberpunk clutter",
  ],

  FITNESS_DOMINANCE: [
    "preserve athletic controlled force and dynamic performance energy",
    "avoid becoming static glossy muscle portrait",
  ],

  CHAMPAGNE_GLAM: [
    "preserve sparkling evening luxury and champagne glamour",
    "avoid royal authority, dark minimalism, or cheap glitter",
  ],

  MONOCHROME_SHADOW: [
    "preserve black-white shadow sculpture and strong contrast",
    "avoid becoming simple black dress photography or light-driven glamour",
  ],

  GLASS_TRANSPARENCY: [
    "preserve optical transparency, refraction, and glass-like elegance",
    "avoid chrome metal, plastic transparency, or cipher-skin markings",
  ],

  SILK_TENSION: [
    "preserve soft fabric tension and refined satin-like restraint",
    "avoid becoming champagne glam or directional pulled flow",
  ],

  AFTER_DARK_MINIMAL: [
    "preserve restrained dark minimal sensuality",
    "avoid sovereign void dominance, excessive drama, or decorative glam",
  ],

  ZERO_GRAVITY: [
    "preserve weightless expansion, suspended flow, and gravity-free elegance",
    "avoid becoming pulled tension flow or simple draped dress",
  ],

  LIGHT_DRIVEN: [
    "preserve body sculpted by light as the main identity",
    "avoid neon noir mood, monochrome shadow dominance, or generic studio lighting",
  ],

  TENSION_FLOW: [
    "preserve pulled directional flow and tension-driven movement",
    "avoid becoming zero-gravity free flow or simple silk tension",
  ],

  CIPHER_SKIN: [
    "preserve subtle skin-interface traces as the main identity",
    "keep cipher details sparse, skin-integrated, and non-readable",
    "avoid UI overlays, readable text, tattoo drift, neon noir drift, metal drift, or glass drift",
  ],

  SOVEREIGN_VOID: [
    "preserve sovereign presence dominating empty space",
    "avoid simple minimal dress photography, champagne glam, or soft power drift",
  ],
};

export function getGlobalGuardPrompts(): string[] {
  return GLOBAL_NEGATIVE_GUARDS;
}

export function getLookRoleGuardPrompts(lookIndex: 0 | 1 | 2 | 3): string[] {
  return LOOK_ROLE_GUARDS[lookIndex];
}

export function getPresetGuardPrompts(presetId: PresetId): string[] {
  return PRESET_GUARDS[presetId];
}
