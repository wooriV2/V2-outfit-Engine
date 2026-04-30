import type { EngineState } from "../types/engine";

type LookCode = "look0" | "look1" | "look2" | "look3";

type FormatPromptGeminiParams = {
  state: EngineState;
  rawPrompt: string;
  presetCode?: string;
  lookCode?: LookCode | string;
};

const LOOK_ROLE_MAP: Record<LookCode, string> = {
  look0: [
    "Representative look.",
    "Clean, stable, iconic, and highly readable.",
    "Prioritize balance, clarity, centered elegance, and preset-defining presence.",
  ].join(" "),
  look1: [
    "Glam look.",
    "More attractive, polished, elegant, and visibly more dynamic.",
    "Prioritize beauty, entrance energy, dress flow, and premium red-carpet appeal.",
  ].join(" "),
  look2: [
    "Intensity look.",
    "Stronger tension, contrast, attitude, compression, and visual force.",
    "Prioritize obvious separation through cropped framing, asymmetry, body tension, and stronger editorial pressure.",
  ].join(" "),
  look3: [
    "Character look.",
    "Most distinctive and expressive within the preset boundary.",
    "Prioritize memorable identity, silhouette drama, directional mood, and unique editorial attitude without leaving the preset family.",
  ].join(" "),
};

const PRESET_GUARD_MAP: Record<string, string> = {
  GLASS_TRANSPARENCY: [
    "Preserve transparent optical logic.",
    "Preserve clean refraction behavior.",
    "Keep the silhouette clearly legible beneath the transparent structure.",
    "Do not drift into latex, chrome, liquid metal, plastic-looking transparency, or fetish styling.",
  ].join(" "),
  CHAMPAGNE_GLAM: [
    "Preserve warm luxury glamour.",
    "Preserve elegant eveningwear presence and expensive red-carpet mood.",
    "Keep the result rich, upscale, sensual, and refined.",
    "Do not drift into cold glass precision, aggressive fetish styling, futuristic chrome mood, or cheap glittery pageant styling.",
  ].join(" "),
};

function clean(text: string): string {
  return (text ?? "").trim();
}

function inferLookCode(input?: string): LookCode | undefined {
  if (!input) return undefined;

  if (
    input === "look0" ||
    input === "look1" ||
    input === "look2" ||
    input === "look3"
  ) {
    return input;
  }

  return undefined;
}

function inferPresetCode(
  state: EngineState,
  presetCode?: string
): string | undefined {
  if (presetCode?.trim()) return presetCode.trim();

  const candidates = [
    (state as Record<string, unknown>)?.presetCode,
    (state as Record<string, unknown>)?.preset,
    (state as Record<string, unknown>)?.presetId,
    (state as Record<string, unknown>)?.presetName,
    (state as Record<string, unknown>)?.id,
  ];

  for (const value of candidates) {
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return undefined;
}

function inferLookFromState(
  state: EngineState,
  lookCode?: string
): LookCode | undefined {
  const direct = inferLookCode(lookCode);
  if (direct) return direct;

  const candidates = [
    (state as Record<string, unknown>)?.lookCode,
    (state as Record<string, unknown>)?.look,
    (state as Record<string, unknown>)?.lookId,
    (state as Record<string, unknown>)?.recommendedLook,
  ];

  for (const value of candidates) {
    if (typeof value === "string") {
      const normalized = inferLookCode(value);
      if (normalized) return normalized;
    }
  }

  const lookIndex = (state as Record<string, unknown>)?.lookIndex;
  if (typeof lookIndex === "number") {
    if (lookIndex === 0) return "look0";
    if (lookIndex === 1) return "look1";
    if (lookIndex === 2) return "look2";
    if (lookIndex === 3) return "look3";
  }

  return undefined;
}

function normalizePresetKey(presetCode?: string): string | undefined {
  if (!presetCode) return undefined;

  const normalized = presetCode.trim();
  const upper = normalized.toUpperCase().replace(/[\s-]+/g, "_");

  if (upper.includes("GLASS")) return "GLASS_TRANSPARENCY";
  if (upper.includes("CHAMPAGNE")) return "CHAMPAGNE_GLAM";

  return upper;
}

function buildPresetGuard(presetCode?: string): string {
  const normalized = normalizePresetKey(presetCode);

  if (!normalized) {
    return [
      "Preserve the exact preset identity already defined in the raw prompt.",
      "Do not introduce a different preset mood or concept.",
    ].join(" ");
  }

  return (
    PRESET_GUARD_MAP[normalized] ??
    [
      `Preserve the exact identity of preset "${presetCode}".`,
      "Do not introduce another preset family, material logic, or concept.",
    ].join(" ")
  );
}

function buildLookRole(lookCode?: LookCode): string {
  if (!lookCode) {
    return [
      "Preserve the intended role of the current look.",
      "Make the look clearly distinguishable without leaving the preset boundary.",
    ].join(" ");
  }

  return LOOK_ROLE_MAP[lookCode];
}

function replaceFirst(
  text: string,
  search: string,
  replacement: string
): string {
  if (!text.includes(search)) return text;
  return text.replace(search, replacement);
}

function appendBlock(text: string, title: string, body: string): string {
  return `${text}\n\n[${title}]\n${body}`;
}

function patchGlassPrompt(rawPrompt: string, lookCode?: LookCode): string {
  let patched = rawPrompt;

  if (lookCode === "look2") {
    patched = replaceFirst(patched, "SYMMETRICAL STATIC", "LEANING");
    patched = replaceFirst(
      patched,
      "optical precision and sculptural clarity",
      "optical precision, sculptural clarity, and stronger asymmetric editorial tension"
    );
  }

  return patched;
}

function patchChampagnePrompt(rawPrompt: string, lookCode?: LookCode): string {
  let patched = rawPrompt;

  if (!lookCode) return patched;

  switch (lookCode) {
    case "look0":
      patched = replaceFirst(
        patched,
        "[SCENE]",
        "[SCENE] centered grand-luxury readability, stable composition, iconic symmetry, premium arrival balance, "
      );
      patched = replaceFirst(
        patched,
        "[STYLE+]",
        "[STYLE+] representative baseline, centered full-length emphasis, poised red-carpet readability, "
      );
      break;

    case "look1":
      patched = replaceFirst(
        patched,
        "[SCENE]",
        "[SCENE] candid glamour, dynamic entrance energy, editorial movement, asymmetric arrival moment, "
      );
      patched = replaceFirst(
        patched,
        "[STYLE+]",
        "[STYLE+] off-center glamour, walk-shot framing, motion-led elegance, more spontaneous editorial capture, "
      );
      patched = replaceFirst(
        patched,
        "[ADVANCED]",
        "[ADVANCED] candid separation, motion priority, asymmetry priority, less static hero framing, "
      );
      break;

    case "look2":
      patched = replaceFirst(
        patched,
        "[SCENE]",
        "[SCENE] compressed editorial tension, asymmetry, pressure, intimate luxury framing, stronger visual weight, "
      );
      patched = replaceFirst(
        patched,
        "[STYLE+]",
        "[STYLE+] intensity framing, stronger body tension, more compressed crop feeling, attitude-forward elegance, "
      );
      patched = replaceFirst(
        patched,
        "[ADVANCED]",
        "[ADVANCED] asymmetry priority, contrast priority, tension priority, sharper editorial pressure, "
      );
      break;

    case "look3":
      patched = replaceFirst(
        patched,
        "[SCENE]",
        "[SCENE] directional character mood, silhouette drama, more cinematic luxury atmosphere, memorable identity emphasis, "
      );
      patched = replaceFirst(
        patched,
        "[STYLE+]",
        "[STYLE+] character-driven attitude, dramatic silhouette reading, distinctive editorial identity, directional presence, "
      );
      patched = replaceFirst(
        patched,
        "[ADVANCED]",
        "[ADVANCED] silhouette priority, mood priority, character priority, more expressive luxury separation, "
      );
      break;
  }

  return patched;
}

function patchRawPromptForGemini(
  rawPrompt: string,
  presetCode?: string,
  lookCode?: LookCode
): string {
  const normalizedPreset = normalizePresetKey(presetCode);

  if (normalizedPreset === "GLASS_TRANSPARENCY") {
    return patchGlassPrompt(rawPrompt, lookCode);
  }

  if (normalizedPreset === "CHAMPAGNE_GLAM") {
    return patchChampagnePrompt(rawPrompt, lookCode);
  }

  return rawPrompt;
}

function forceSceneSeparation(
  rawPrompt: string,
  presetCode?: string,
  lookCode?: LookCode
): string {
  const normalizedPreset = normalizePresetKey(presetCode);

  if (normalizedPreset !== "CHAMPAGNE_GLAM" || !lookCode) {
    return rawPrompt;
  }

  switch (lookCode) {
    case "look0":
      return appendBlock(
        rawPrompt,
        "SCENE LOCK",
        [
          "centered red carpet",
          "full-body hero shot",
          "symmetrical composition",
          "grand hotel entrance",
          "balanced framing",
          "static iconic pose language",
          "no asymmetry",
          "no candid feeling",
        ].join(", ")
      );

    case "look1":
      return appendBlock(
        rawPrompt,
        "SCENE LOCK",
        [
          "mid-walk candid capture",
          "off-center composition",
          "3/4 body preferred over full-body hero shot",
          "dynamic stride",
          "editorial snapshot energy",
          "non-symmetrical red carpet framing",
          "spontaneous movement emphasis",
          "avoid centered hero composition",
        ].join(", ")
      );

    case "look2":
      return appendBlock(
        rawPrompt,
        "SCENE LOCK",
        [
          "side corridor or edge-of-hall location",
          "wall interaction",
          "leaning pose",
          "close editorial crop",
          "tight space feeling",
          "asymmetric composition",
          "compressed perspective",
          "avoid centered carpet hero shot",
        ].join(", ")
      );

    case "look3":
      return appendBlock(
        rawPrompt,
        "SCENE LOCK",
        [
          "dark cinematic hallway",
          "strong backlight",
          "silhouette dominance",
          "fog or haze",
          "dramatic shadow separation",
          "moody non-red-carpet atmosphere",
          "directional light priority",
          "avoid bright centered hotel glamour shot",
        ].join(", ")
      );

    default:
      return rawPrompt;
  }
}

function forceCameraSeparation(
  rawPrompt: string,
  presetCode?: string,
  lookCode?: LookCode
): string {
  const normalizedPreset = normalizePresetKey(presetCode);

  if (normalizedPreset !== "CHAMPAGNE_GLAM" || !lookCode) {
    return rawPrompt;
  }

  switch (lookCode) {
    case "look0":
      return appendBlock(
        rawPrompt,
        "CAMERA LOCK",
        [
          "front-facing camera",
          "full-body framing locked",
          "centered subject",
          "formal red-carpet hero shot",
          "stable eye-level elegance",
        ].join(", ")
      );

    case "look1":
      return appendBlock(
        rawPrompt,
        "CAMERA LOCK",
        [
          "off-center camera placement",
          "3/4 body framing preferred",
          "walking-capture perspective",
          "slightly candid editorial angle",
          "avoid static centered front hero shot",
        ].join(", ")
      );

    case "look2":
      return appendBlock(
        rawPrompt,
        "CAMERA LOCK",
        [
          "side-angle camera",
          "compressed crop",
          "closer editorial distance",
          "intimate tension framing",
          "avoid wide centered composition",
        ].join(", ")
      );

    case "look3":
      return appendBlock(
        rawPrompt,
        "CAMERA LOCK",
        [
          "cinematic directional camera",
          "silhouette-reading composition",
          "backlit scene priority",
          "moody atmospheric depth",
          "avoid bright red-carpet center framing",
        ].join(", ")
      );

    default:
      return rawPrompt;
  }
}

function forceLookExclusivity(
  rawPrompt: string,
  presetCode?: string,
  lookCode?: LookCode
): string {
  const normalizedPreset = normalizePresetKey(presetCode);

  if (normalizedPreset !== "CHAMPAGNE_GLAM" || !lookCode) {
    return rawPrompt;
  }

  switch (lookCode) {
    case "look0":
      return appendBlock(
        rawPrompt,
        "EXCLUSIVITY",
        "This look must remain the formal centered anchor look and must not resemble the candid walk, corridor tension, or dark cinematic silhouette looks."
      );

    case "look1":
      return appendBlock(
        rawPrompt,
        "EXCLUSIVITY",
        "This look must read as a candid moving glamour capture and must not resemble the centered anchor look, corridor pressure look, or dark silhouette character look."
      );

    case "look2":
      return appendBlock(
        rawPrompt,
        "EXCLUSIVITY",
        "This look must read as tight editorial side-pressure and must not resemble the centered anchor look, candid walk look, or dark cinematic silhouette look."
      );

    case "look3":
      return appendBlock(
        rawPrompt,
        "EXCLUSIVITY",
        "This look must read as the darkest cinematic character look and must not resemble the centered anchor look, candid walk glamour look, or side-pressure editorial look."
      );

    default:
      return rawPrompt;
  }
}

export default function formatPromptGemini({
  state,
  rawPrompt,
  presetCode,
  lookCode,
}: FormatPromptGeminiParams): string {
  const resolvedPresetCode = inferPresetCode(state, presetCode);
  const resolvedLookCode = inferLookFromState(state, lookCode);

  const presetGuard = buildPresetGuard(resolvedPresetCode);
  const lookRole = buildLookRole(resolvedLookCode);

  const patchedRawPrompt = forceLookExclusivity(
    forceCameraSeparation(
      forceSceneSeparation(
        patchRawPromptForGemini(
          clean(rawPrompt),
          resolvedPresetCode,
          resolvedLookCode
        ),
        resolvedPresetCode,
        resolvedLookCode
      ),
      resolvedPresetCode,
      resolvedLookCode
    ),
    resolvedPresetCode,
    resolvedLookCode
  );

  return [
    "You are not creating a new concept or rebuilding the state.",
    "You are interpreting an already resolved full-state prompt.",
    "",
    "[NON-NEGOTIABLE RULES]",
    "- Preserve the resolved state exactly.",
    "- Preserve the preset identity exactly.",
    "- Do not replace or redesign the base preset or look identity.",
    "- Do not rewrite or replace body, outfit, scene, style, advanced, or controlled logic.",
    "- Do not invent missing state.",
    "- Do not simplify the prompt into a generic image concept.",
    "- Do not collapse different looks into the same visual result.",
    "",
    "[PRESET GUARD]",
    presetGuard,
    "",
    "[LOOK ROLE]",
    lookRole,
    "",
    "[AMPLIFICATION RULES]",
    "- Amplify only the visual differences already implied in the raw prompt.",
    "- Increase look separation through pose, framing, angle, camera distance, silhouette tension, lighting emphasis, styling attitude, and scene mood.",
    "- Keep the result clearly within the same preset family.",
    "- Make the image intentional, premium, editorial, and visually distinct from other looks in the same preset.",
    "",
    "[QUALITY CONTROL]",
    "- Preserve material fidelity.",
    "- Preserve silhouette readability.",
    "- Preserve editorial elegance and coherence.",
    "- Avoid preset contamination.",
    "- Avoid cheap styling.",
    "- Avoid generic repetition across looks.",
    "- Avoid weakening the material logic.",
    "- Avoid changing the subject into a different concept.",
    "",
    "[RAW PROMPT]",
    patchedRawPrompt,
  ].join("\n");
}
