// Bitcoin Closing Price on 7 December — make.fun entry program.
//
// Writes exactly one text to /output/entry.txt: one exact Bitcoin price
// in USD for the Binance BTC/USDT daily close on 7 December 2026, plus
// one sentence of concrete reasoning behind that number.
//
// The call was reasoned at build time (06 Dec 2026, ~03:40 WIB) from
// fresh market data: BTC had just printed two capitulation days
// (4 Dec close $45,500, 5 Dec close near $43,300 after breaking $50,000
// for the first time since Aug 2024), with a 5 Dec intraday low of
// $40,833 on Binance and forced selling linked to the Trump Media
// $25M margin call. The program ships the finished call; it reads
// nothing from the network, the git history, or any file it does not ship.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 7 December at $41,274: the 5 December break of $42,000 printed a $40,833 low, and forced selling from the Trump Media margin call keeps pressing price toward the $40,000 round level while dip-buying there caps the slide.";

// The committed call price. The reasoning sentence may name other levels
// ($42,000, $40,833, $40,000), but the call itself must appear exactly once.
const CALL_PRICE = "$41,274";

// Gate self-check, run before anything is written: the sealed scorer only
// accepts 1-240 characters of non-whitespace UTF-8 text, so refuse to
// produce a file that would fail it.
const priceMentions = ENTRY.split(CALL_PRICE).length - 1;
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0 || priceMentions !== 1) {
  console.error(
    `gate self-check failed: ${ENTRY.length} chars, call price mentioned ${priceMentions} time(s)`,
  );
  process.exit(1);
}

const outDir = "/output";
const outPath = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Read the file back and confirm it holds exactly what was committed, so a
// partial or failed write is caught here instead of at grading time.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  console.error("read-back check failed: entry.txt does not match the committed call");
  process.exit(1);
}
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
