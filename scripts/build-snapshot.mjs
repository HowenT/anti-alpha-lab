import { mkdir, writeFile } from "node:fs/promises";
import { buildPublicSnapshot } from "../lib/polymarket.js";

const snapshot = await buildPublicSnapshot();
await mkdir(new URL("../public/data/", import.meta.url), { recursive: true });
await writeFile(
  new URL("../public/data/snapshot.json", import.meta.url),
  JSON.stringify(snapshot, null, 2) + "\n",
  "utf8"
);
console.log(
  `Wrote public snapshot: ${snapshot.screenedWallets} wallets, ${snapshot.closedPositions} positions.`
);
