type TextItem = { str: string; transform: number[]; width: number; height: number };
type Viewport = { width: number; height: number; scale: number; convertToViewportPoint: (x: number, y: number) => number[] };
export type SourceCell = { value: number; rect: number[] };

export type RevenueEvidence = {
  value?: string;
  labels?: string[];
};

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
const numberPattern = /(?<![\w.,])(?:\(\s*\d[\d,]*(?:\.\d+)?\s*\)|-?\d[\d,]*(?:\.\d+)?)(?![\w.,]|\s*%)/g;

export function matchRevenueCells(
  text: { items: unknown[] }, viewport: Viewport, year: string, evidence: RevenueEvidence,
): SourceCell[] {
  if (!evidence.labels?.length || evidence.value === undefined) return [];
  const words = text.items.filter((item): item is TextItem =>
    !!item && typeof item === "object" && "str" in item && "transform" in item,
  ).filter((item) => item.str.trim()).map((item) => {
    const [x, y] = viewport.convertToViewportPoint(item.transform[4], item.transform[5]);
    return { text: item.str, x, y, width: item.width * viewport.scale, height: item.height * viewport.scale };
  }).sort((a, b) => a.y - b.y || a.x - b.x);

  const lines: { y: number; words: typeof words }[] = [];
  for (const word of words) {
    const last = lines.at(-1);
    if (last && Math.abs(last.y - word.y) < Math.max(2, word.height * .22)) last.words.push(word);
    else lines.push({ y: word.y, words: [word] });
  }

  const rows = lines.map(({ y, words: rowWords }) => {
    let line = "";
    const spans = rowWords.sort((a, b) => a.x - b.x).map((word) => {
      const start = line.length;
      line += word.text + " ";
      return { ...word, start };
    });
    const cells = [...line.matchAll(numberPattern)].flatMap((match) => {
      const start = match.index ?? 0;
      const word = spans.find((span) => start >= span.start && start + match[0].length <= span.start + span.text.length);
      if (!word) return [];
      const raw = match[0];
      const value = Number(raw.replace(/[(),\s]/g, "")) * (raw.startsWith("(") ? -1 : 1);
      const x = word.x + word.width * (start - word.start) / word.text.length;
      const width = word.width * raw.length / word.text.length;
      return [{ value, x, right: x + width, start, rect: [
        x / viewport.width, (word.y - word.height) / viewport.height,
        width / viewport.width, (word.height * 1.2) / viewport.height,
      ] }];
    });
    return { y, line, cells, wordsForLabels: spans, label: normalize(line.slice(0, cells[0]?.start ?? line.length)) };
  });

  const threshold = 32 * viewport.scale;
  const targetLabels = evidence.labels.map((label) => normalize(label).replace(/\d+$/, ""));
  const expected = Number(evidence.value);
  const matches = new Map<string, SourceCell[]>();
  function record(cells: SourceCell[]) {
    if (Math.abs(cells.reduce((sum, cell) => sum + cell.value, 0) - expected) <= 1e-8) {
      matches.set(JSON.stringify(cells.map((cell) => cell.rect)), cells);
    }
  }

  for (const header of rows) {
    const years = header.cells.filter((cell) => cell.value >= 1900 && cell.value <= 2100);
    const selected = years.filter((cell) => String(cell.value) === year);
    if (!selected.length) continue;
    const headerContext = rows.filter((row) => row.y > header.y - 100 * viewport.scale && row.y < header.y + 18 * viewport.scale)
      .map((row) => row.line).join(" ");
    const scale = /\bin (?:u\.s\. dollar )?billions\b/i.test(headerContext) ? 1000
      : /\bin (?:u\.s\. dollar )?thousands\b/i.test(headerContext) ? .001 : 1;

    function matchGeographicColumns(amountRow: typeof header, cells: typeof header.cells) {
      const headings = rows.filter((row) => row.y < header.y && header.y - row.y < 255 * viewport.scale);
      for (const row of headings) {
        const upper = headings.filter((candidate) => candidate.y < row.y && row.y - candidate.y < 13 * viewport.scale);
        const ordered = row.wordsForLabels.filter((word) => normalize(word.text)
          && !/^\(in (?:millions|thousands|billions)\)$/i.test(word.text.trim())
          && !/^\(\d+\)$/.test(word.text.trim()));
        if (ordered.length !== cells.length) continue;
        const indexes = targetLabels.map((label) => ordered.findIndex((word) => {
          if (normalize(word.text) === label) return true;
          return upper.some((above) => above.wordsForLabels.some((fragment) =>
            Math.abs(fragment.x + fragment.width / 2 - word.x - word.width / 2) < 18 * viewport.scale
              && normalize(fragment.text + word.text) === label));
        }));
        if (indexes.every((index) => index >= 0)
            && cells.every((cell, i) => Math.abs(cell.right - ordered[i].x - ordered[i].width) < 48 * viewport.scale)) {
          const context = row.line + " " + amountRow.line;
          const factor = /\bin billions\b/i.test(context) ? 1000 : /\bin thousands\b/i.test(context) ? .001 : scale;
          record(indexes.map((index) => ({ value: cells[index].value * factor, rect: cells[index].rect })));
        }
      }
    }

    // Some filings put geography in columns and the fiscal year on the left.
    if (years.length === 1 && /^\s*[a-z]+\s+\d{1,2},\s+(?:19|20)\d{2}\b/i.test(header.line)) {
      matchGeographicColumns(header, header.cells.filter((cell) => cell.start > selected[0].start));
    }
    if (years.length === 1 && header.line.trim() === year) {
      const following = rows.find((row) => row.y > header.y);
      if (following && following.y - header.y < 30 * viewport.scale
          && /^(?:total)?(?:net|operating)?(?:revenue|revenues|sales)$/.test(following.label)) {
        matchGeographicColumns(following, following.cells);
      }
    }
    if (years.length < 2) continue;

    for (const anchor of selected) {
      const groups = targetLabels.map((label) => rows.flatMap((row) => {
        if (row.y <= header.y || row.y - header.y > 210 * viewport.scale || row.label.replace(/\d+$/, "") !== label) return [];
        const distance = (cell: typeof anchor, candidate: typeof anchor) => Math.min(
          Math.abs(cell.x - candidate.x), Math.abs(cell.right - candidate.right),
        );
        return row.cells.filter((cell) => distance(cell, anchor) <= threshold
          && years.every((other) => other === anchor || distance(cell, anchor) < distance(cell, other)))
          .map((cell) => ({ value: cell.value * scale, rect: cell.rect }));
      }));
      const combinations = groups.reduce((count, group) => count * group.length, 1);
      if (!combinations || combinations > 48) continue;
      let candidates: SourceCell[][] = [[]];
      for (const group of groups) candidates = candidates.flatMap((candidate) => group.map((cell) => [...candidate, cell]));
      candidates.forEach(record);
    }
  }
  return matches.size === 1 ? [...matches.values()][0] : [];
}
