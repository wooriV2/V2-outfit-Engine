import type { BaseAxisId } from "./types";

export function getV2GlobalGuards(): string[] {
  return [
    "preserve the selected base axis as the dominant visual identity",
    "do not let style layer or force layer overpower the base axis",
    "avoid unintended blending between different base axis identities",
    "avoid readable text, labels, logos, captions, UI overlays, or version tags",
    "avoid random artifacts, messy details, unclear materials, or visual noise",
  ];
}

const baseAxisGuards: Record<BaseAxisId, string[]> = {
  LATEX_SURFACE: [
    "latex surface must remain the dominant identity",
    "preserve glossy reflective latex behavior",
    "avoid drifting into wet skin, glass transparency, silk softness, or metal armor",
  ],

  GLASS: [
    "glass transparency must remain the dominant identity",
    "preserve transparent, refractive, optical light-passing behavior",
    "avoid drifting into chrome metal, latex gloss, wet skin, or opaque fabric",
  ],

  CIPHER: [
    "cipher skin must remain the dominant identity",
    "preserve digital signal logic and coded surface rhythm",
    "avoid drifting into ordinary fabric, latex, glass, or metal styling",
  ],

  VOID: [
    "void identity must remain the dominant identity",
    "preserve minimal darkness, negative space, and isolated atmosphere",
    "avoid colorful clutter, luxury glamour, or busy decorative styling",
  ],

  ZERO: [
    "zero gravity must remain the dominant identity",
    "preserve weightless motion and floating spatial logic",
    "avoid heavy grounded posture, rigid stance, or static flat composition",
  ],

  FLOW: [
    "tension flow must remain the dominant identity",
    "preserve directional rhythm, motion tension, and flowing silhouette logic",
    "avoid static flat silhouette or weak directional movement",
  ],
};

export function getV2BaseAxisGuards(baseAxisId: BaseAxisId): string[] {
  return baseAxisGuards[baseAxisId] || [];
}
