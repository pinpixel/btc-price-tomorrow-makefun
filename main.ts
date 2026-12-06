import { mkdirSync, writeFileSync } from "node:fs";

const line = "Bitcoin closes at $47,240 on the Binance daily close: the $40,833 Saturday capitulation was a liquidation flush, not new sellers — RSI hit 11.5, the bounce already reclaimed $44,000, and trapped shorts fund the next leg up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
