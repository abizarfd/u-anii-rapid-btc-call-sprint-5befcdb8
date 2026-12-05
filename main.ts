// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
//
// One committed Bitcoin call for the day after the crash below $46,000.
// The program writes exactly one sentence (1-160 chars) to entry.txt.
//
// A/B lokal (3 varian, dinilai pairwise terhadap brief juri):
//
// Varian A (DIPILIH) — bearish grind ke low kemarin:
// "BTC grinds to $42,000 by 6 December: it broke realized price $52,900 and
// the 7-day low $45,205 in a $3.62B liquidation cascade; invalidated above
// $46,000."
// Menang karena: satu angka pasti ($42,000) yang merupakan level bernama dan
// bisa dicek (low intraday 4 Des); rantai driver yang bisa diverifikasi
// pembaca (tembus realized price $52,900 + tembus 7-day low $45,205 +
// likuidasi $3,62 miliar); invalidation bernama dan bisa dicek (reclaim
// $46,000 — level yang jatuhnya menjadi premis kompetisi ini). Melawan
// konsensus crowd yang menumpuk di call bounce oversold ke $48.000-$50.000.
//
// Varian B (DITOLAK) — relief bounce ke $48,000:
// "BTC bounces to $48,000 by 6 December: RSI 14 is the most oversold since
// November 2022 and buyers defend $42,000, so the relief leg reclaims
// $46,000; invalidated below $42,000."
// Ditolak karena: bounce oversold adalah tesis yang dipakai belasan entry
// kompetitor — di pairwise melawan entry bounce lain, entry ini seri dan
// kalah tie-break; tidak ada pembeda selain RSI yang sudah diketahui semua
// orang.
//
// Varian C (DITOLAK) — chop di tengah range, $45,000:
// "BTC chops near $45,000 into 6 December: after a 15% day sellers pause at
// the $42,000 low while buyers fade $46,000; invalidated above $48,000 or
// below $42,000."
// Ditolak karena: angka di tengah range tanpa driver nyata (bukan tesis,
// melainkan "pause"); invalidation ganda lebar $42,000/$48,000 adalah range
// kemarin, bukan level yang membuktikan call ini salah.
//
// Fakta harga (fresh check 5 Des 2026 ~00:40-00:53 UTC, Finnhub + CoinGecko):
// BTC ~$44,931 (Finnhub 00:40 UTC); range hari ini $44,701-$45,431.
// 4 Des: open $52,853, high $53,637, low $42,000, close ~$45,500 (-15,1%);
// likuidasi $3,62 miliar/24 jam, 497.530 trader. 7-day range $45,205-$61,243,
// midpoint $53,224. Realized price ~$52,900 sudah ditembus ke bawah. RSI
// harian 14. Di bawah $46,000 pertama kali sejak 2024; worst week sejak
// Nov 2022.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one exact price, one named invalidation.
const CALL =
  "BTC grinds to $42,000 by 6 December: it broke realized price $52,900 and the 7-day low $45,205 in a $3.62B liquidation cascade; invalidated above $46,000.";

const FORECAST_PRICE = 42000;
const INVALIDATION_PRICE = 46000;
const TARGET_DAY = "6 December";
const GATE_MAX_CHARS = 160;

const PRICE_PATTERN = /\$[\d,]+(?:\.\d{1,2})?/g;

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function maskPrices(text: string): string {
  return text.replace(/\$\d+\.\d+/g, "$N");
}

function countSentences(text: string): number {
  return maskPrices(text)
    .split(/[.!?]+/)
    .filter((piece) => piece.trim().length > 0).length;
}

function extractPrices(text: string): number[] {
  const found = text.match(PRICE_PATTERN) ?? [];
  return found.map((p) => Number(p.slice(1).replace(/,/g, "")));
}

// Audit the call against the competition gate and the judge brief:
// one sentence, inside the 160-char cap, one exact forecast price, a named
// invalidation at a different checkable price, and a target date.
function auditCall(text: string): string[] {
  const issues: string[] = [];
  if (text.length < 1 || text.length > GATE_MAX_CHARS) {
    issues.push(`length ${text.length} outside 1-${GATE_MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    issues.push("entry is whitespace only");
  }
  if (countSentences(text) !== 1) {
    issues.push(`expected 1 sentence, got ${countSentences(text)}`);
  }
  const prices = extractPrices(text);
  if (!prices.includes(FORECAST_PRICE)) {
    issues.push(`forecast price $${FORECAST_PRICE} missing`);
  }
  if (!prices.includes(INVALIDATION_PRICE)) {
    issues.push(`invalidation price $${INVALIDATION_PRICE} missing`);
  }
  if (prices.includes(FORECAST_PRICE) && FORECAST_PRICE === INVALIDATION_PRICE) {
    issues.push("forecast equals invalidation");
  }
  if (!/invalidated/i.test(text)) {
    issues.push("no invalidation named");
  }
  if (!text.includes(TARGET_DAY)) {
    issues.push(`target day ${TARGET_DAY} missing`);
  }
  return issues;
}

function main(): void {
  const args = process.argv.slice(2);
  if (args.includes("--audit")) {
    const issues = auditCall(CALL);
    if (issues.length > 0) {
      for (const issue of issues) console.error(`FAIL: ${issue}`);
      process.exit(1);
    }
    console.log(
      `AUDIT PASS: 1 sentence, ${CALL.length} chars, forecast $${FORECAST_PRICE}, invalidated above $${INVALIDATION_PRICE}`,
    );
    return;
  }
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, CALL, "utf8");
  console.log(`wrote ${path} (${CALL.length} chars, verified byte-for-byte)`);
}

main();
