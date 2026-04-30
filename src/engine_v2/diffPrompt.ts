export type DiffTokenType = "added" | "removed";

export type DiffToken = {
  type: DiffTokenType;
  text: string;
};

const IMPORTANT_KEYWORDS = [
  "latex",
  "reflection",
  "silhouette",
  "compression",
  "specular",
  "lighting",
  "material",
  "identity",
  "drift",
];

const normalize = (t: string) => t.toLowerCase().trim().replace(/\s+/g, " ");

const split = (p: string) =>
  p
    .replace(/\n/g, ",")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

const isImportant = (text: string): boolean => {
  const lower = text.toLowerCase();
  return IMPORTANT_KEYWORDS.some((k) => lower.includes(k));
};

const compressGroup = (text: string): string => {
  const lower = text.toLowerCase();

  if (lower.includes("latex")) return "latex identity";
  if (lower.includes("reflection")) return "reflection";
  if (lower.includes("silhouette")) return "silhouette";
  if (lower.includes("specular")) return "specular";
  if (lower.includes("lighting")) return "lighting";
  if (lower.includes("material")) return "material";
  if (lower.includes("drift")) return "drift control";

  return text;
};

export function diffPromptParts(
  basePrompt: string,
  targetPrompt: string
): DiffToken[] {
  const base = split(basePrompt).map(normalize);
  const target = split(targetPrompt).map(normalize);

  const baseSet = new Set(base);
  const targetSet = new Set(target);

  const addedRaw = target.filter((t) => !baseSet.has(t));
  const removedRaw = base.filter((t) => !targetSet.has(t));

  const added = addedRaw.filter(isImportant).map((t) => compressGroup(t));

  const removed = removedRaw.filter(isImportant).map((t) => compressGroup(t));

  const unique = (arr: string[]) => [...new Set(arr)];

  return [
    ...unique(added).map((t) => ({ type: "added" as const, text: t })),
    ...unique(removed).map((t) => ({ type: "removed" as const, text: t })),
  ];
}
