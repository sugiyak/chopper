import { SentenceObject } from "@/lib/context";

const HEADER = ["source", "translation", "new_paragraph"];

const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;

// Build a CSV with one sentence per row. new_paragraph keeps paragraph breaks
// so an exported file can be imported again without losing them.
export function buildCsv(sentences: SentenceObject[]): string {
  const rows = sentences.map(s =>
    [escape(s.original.trim()), escape(s.translation), s.newParagraph ? "1" : "0"].join(",")
  );
  return "﻿" + [HEADER.join(","), ...rows].join("\r\n");
}

// Split CSV text into rows of cells, handling quotes, commas and line breaks inside cells.
function parseRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell !== "" || row.length > 0) { row.push(cell); rows.push(row); }
  return rows;
}

// Turn a CSV (source, translation, optional new_paragraph) back into sentences.
// Throws an error with a readable message if the file has no usable rows.
export function parseCsv(text: string): SentenceObject[] {
  const rows = parseRows(text.replace(/^﻿/, ""))
    .filter(r => r.some(cell => cell.trim() !== ""));

  if (rows.length > 0 && rows[0][0]?.trim().toLowerCase() === "source") rows.shift();

  const sentences = rows
    .filter(r => (r[0] ?? "").trim() !== "")
    .map(r => ({
      original: r[0].trim(),
      translation: r[1] ?? "",
      tags: [] as string[],
      newParagraph: ["1", "true", "yes"].includes((r[2] ?? "").trim().toLowerCase()),
    }));

  if (sentences.length === 0) {
    throw new Error("No sentences found in this CSV. Use a file exported from Chopper, or one with source text in the first column and translations in the second.");
  }
  sentences[0].newParagraph = false;
  return sentences;
}
