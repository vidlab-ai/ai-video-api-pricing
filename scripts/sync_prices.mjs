#!/usr/bin/env node
/**
 * Syncs live AI Video API prices from https://vidlab.ai/ai-video-api-price-index.csv
 * and updates:
 *   - data/prices.csv
 *   - data/prices.json
 *   - README.md (between <!-- PRICE_TABLE:START --> and <!-- PRICE_TABLE:END -->)
 *
 * Usage:
 *   node scripts/sync_prices.mjs
 *   PRICE_INDEX_CSV_URL=https://vidlab.ai/ai-video-api-price-index.csv node scripts/sync_prices.mjs
 *   node scripts/sync_prices.mjs --from-local   # rebuilds JSON + README from data/prices.csv without network
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CSV_PATH = path.join(ROOT, "data", "prices.csv");
const JSON_PATH = path.join(ROOT, "data", "prices.json");
const README_PATH = path.join(ROOT, "README.md");
const CSV_URL = process.env.PRICE_INDEX_CSV_URL || "https://vidlab.ai/ai-video-api-price-index.csv";
const FROM_LOCAL = process.argv.includes("--from-local");

const START_MARKER = "<!-- PRICE_TABLE:START -->";
const END_MARKER = "<!-- PRICE_TABLE:END -->";

const FEATURED_MODELS = [
  "seedance-2.5",
  "seedance-2.5-flash",
  "veo-3.1",
  "veo-3.1-fast",
  "kling-4.0",
  "kling-3.0",
  "wan-3.0",
  "hailuo-2.3",
  "grok-imagine-video-1.5",
  "magi-2",
  "nano-banana-pro",
  "nano-banana-2",
  "seedream-5.5",
];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      field = "";
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((c) => c.length > 0)) rows.push(row);
  }
  if (!rows.length) return [];
  const header = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cols) => {
    const obj = {};
    for (let i = 0; i < header.length; i++) obj[header[i]] = (cols[i] ?? "").trim();
    if (obj.usd !== undefined && obj.usd !== "") obj.usd = Number(obj.usd);
    return obj;
  });
}

function fmtUsd(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return "—";
  const rounded = Math.round(n * 1e4 + 1e-7) / 1e4;
  const [i, d = ""] = rounded.toFixed(4).replace(/0+$/, "").split(".");
  return `$${i}.${d.padEnd(2, "0")}`;
}

function unitShort(unit) {
  if (unit === "per_second") return "/s";
  if (unit === "per_image") return "/img";
  if (unit === "per_minute") return "/min";
  if (unit === "per_job") return "/job";
  return "";
}

function renderSummaryTable(rows) {
  const byModel = new Map();
  for (const r of rows) {
    if (!byModel.has(r.model)) byModel.set(r.model, []);
    byModel.get(r.model).push(r);
  }

  const orderedModels = [
    ...FEATURED_MODELS.filter((id) => byModel.has(id)),
    ...[...byModel.keys()].filter((id) => !FEATURED_MODELS.includes(id)).sort(),
  ];

  const lines = [
    "| Model | Card | Setting | VidLab | Lowest Other Platform | Highest Listed | Source / Checked |",
    "| --- | --- | --- | ---: | --- | --- | --- |",
  ];

  for (const modelId of orderedModels) {
    const mRows = byModel.get(modelId);
    // Group by (card, setting)
    const buckets = new Map();
    for (const r of mRows) {
      const k = `${r.card}|${r.setting}`;
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(r);
    }
    for (const group of buckets.values()) {
      const sample = group[0];
      const u = unitShort(sample.unit);
      const vidlab = group.find((x) => x.provider === "vidlab");
      const rivals = group.filter((x) => x.provider !== "vidlab" && typeof x.usd === "number" && !Number.isNaN(x.usd));
      rivals.sort((a, b) => a.usd - b.usd || a.provider_name.localeCompare(b.provider_name));
      const lowOther = rivals[0];
      const highOther = rivals.at(-1);
      const latestChecked = group.map((x) => x.checked).filter(Boolean).sort().at(-1) || "";
      const vidlabCell = vidlab ? `**${fmtUsd(vidlab.usd)}${u}**` : "—";
      const lowOtherCell = lowOther ? `${lowOther.provider_name} (${fmtUsd(lowOther.usd)}${u})` : "—";
      const highCell = highOther ? `${highOther.provider_name} (${fmtUsd(highOther.usd)}${u})` : "—";
      const sourceCell = lowOther?.source?.startsWith("https://")
        ? `[Source](${lowOther.source}) (${latestChecked})`
        : latestChecked || "—";
      lines.push(
        `| \`${sample.model}\` (${sample.name}) | ${sample.card} | \`${sample.setting}\` | ${vidlabCell} | ${lowOtherCell} | ${highCell} | ${sourceCell} |`
      );
    }
  }

  return lines.join("\n");
}

async function main() {
  let csvText;
  if (FROM_LOCAL) {
    csvText = fs.readFileSync(CSV_PATH, "utf8");
  } else {
    const res = await fetch(CSV_URL, {
      headers: { "user-agent": "vidlab-ai/ai-video-api-pricing sync_prices.mjs" },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch ${CSV_URL}: HTTP ${res.status}`);
    }
    csvText = await res.text();
    if (!csvText.startsWith("model,name,card,setting,provider,")) {
      throw new Error(`Unexpected CSV header from ${CSV_URL}`);
    }
    fs.mkdirSync(path.dirname(CSV_PATH), { recursive: true });
    fs.writeFileSync(CSV_PATH, csvText.endsWith("\n") ? csvText : `${csvText}\n`);
  }

  const rows = parseCsv(csvText);
  if (!rows.length) throw new Error("No price rows parsed from CSV.");

  const checkedDates = rows.map((r) => r.checked).filter(Boolean).sort();
  const updated = checkedDates.at(-1) || new Date().toISOString().slice(0, 10);
  const models = [...new Set(rows.map((r) => r.model))];
  const providers = [...new Set(rows.map((r) => r.provider))];

  const jsonDoc = {
    source: "https://vidlab.ai/ai-video-api-price-index",
    csv_url: CSV_URL,
    currency: "USD",
    updated,
    summary: {
      models: models.length,
      providers: providers.length,
      rows: rows.length,
    },
    rows,
  };
  fs.mkdirSync(path.dirname(JSON_PATH), { recursive: true });
  fs.writeFileSync(JSON_PATH, `${JSON.stringify(jsonDoc, null, 2)}\n`);

  if (fs.existsSync(README_PATH)) {
    const readme = fs.readFileSync(README_PATH, "utf8");
    const startIdx = readme.indexOf(START_MARKER);
    const endIdx = readme.indexOf(END_MARKER);
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      const table = renderSummaryTable(rows);
      const block = `${START_MARKER}\n_Last synced: **${updated}** · ${models.length} models · ${providers.length} platforms · ${rows.length} verified price points · [Live CSV](https://vidlab.ai/ai-video-api-price-index.csv)_\n\n${table}\n${END_MARKER}`;
      const nextReadme = readme.slice(0, startIdx) + block + readme.slice(endIdx + END_MARKER.length);
      fs.writeFileSync(README_PATH, nextReadme);
    }
  }

  console.log(`Synced ${rows.length} rows across ${models.length} models and ${providers.length} providers (updated ${updated}).`);
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
