import type { FormattedV2Prompt } from "./formatV2Prompt";

const MAX_SECTION_ITEMS: Record<string, number> = {
  CONCEPT: 4,
  BODY: 10,
  OUTFIT: 12,
  "UPPER STRUCTURE": 8,
  SCENE: 10,
  "STYLE+": 8,
  ADVANCED: 8,
  CONTROLLED: 10,
};

const NEVER_COMPRESS_SECTIONS = new Set([
  "LOOK ROLE - SAFE HARD CONTROL | REPRESENTATIVE",
  "LOOK ROLE - SAFE HARD CONTROL | GLAM",
  "LOOK ROLE - SAFE HARD CONTROL | INTENSITY",
  "LOOK ROLE - SAFE HARD CONTROL | CHARACTER",
  "ROLE OBJECTIVE",
  "SAFE FORCE",
  "EXPOSURE CONTROL",
  "UPPER STRUCTURE CONTROL",
  "LENGTH / SILHOUETTE CONTROL",
  "LATEX PRESSURE CONTROL",
  "POSE CONTROL",
  "COMPOSITION CONTROL",
  "BOUNDARY",
  "BASE AXIS LOCK",
  "STYLE LAYER CONTROL",
  "REALISM CONTROL",
]);

function splitCommaItems(text: string): string[] {
  return text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function uniqueItems(items: string[]): string[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    const key = item.toLowerCase();

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function compressCommaContent(sectionTitle: string, content: string): string {
  const maxItems = MAX_SECTION_ITEMS[sectionTitle];

  if (!maxItems) {
    return content;
  }

  const items = uniqueItems(splitCommaItems(content));
  return items.slice(0, maxItems).join(", ");
}

function parseSections(
  text: string
): Array<{ title: string; content: string[] }> {
  const lines = text.split("\n");
  const sections: Array<{ title: string; content: string[] }> = [];

  let current: { title: string; content: string[] } | null = null;

  lines.forEach((line) => {
    const match = line.match(/^\[(.+)\]$/);

    if (match) {
      current = {
        title: match[1],
        content: [],
      };
      sections.push(current);
      return;
    }

    if (current) {
      current.content.push(line);
    }
  });

  return sections;
}

function renderSections(
  sections: Array<{ title: string; content: string[] }>
): string {
  return sections
    .map((section) => {
      const rawContent = section.content.join("\n").trim();

      if (!rawContent) {
        return `[${section.title}]`;
      }

      if (NEVER_COMPRESS_SECTIONS.has(section.title)) {
        return `[${section.title}]\n${rawContent}`;
      }

      const compressedContent = compressCommaContent(section.title, rawContent);

      return `[${section.title}]\n${compressedContent}`;
    })
    .join("\n\n")
    .trim();
}

function compressPositive(text: string): string {
  const sections = parseSections(text);
  return renderSections(sections);
}

function compressNegative(text: string): string {
  const items = uniqueItems(splitCommaItems(text));
  return items.slice(0, 30).join(", ");
}

export function compressV2Prompt(prompt: FormattedV2Prompt): FormattedV2Prompt {
  return {
    positive: compressPositive(prompt.positive),
    negative: compressNegative(prompt.negative),
  };
}
