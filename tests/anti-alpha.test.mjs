import assert from "node:assert/strict";
import test from "node:test";
import { anonymousWalletId, estimateWallet, rankWallets } from "../lib/anti-alpha.js";

const position = (realizedPnl, totalBought = 100, avgPrice = 0.5) => ({
  realizedPnl,
  totalBought,
  avgPrice,
});

test("anonymous IDs are deterministic and do not reveal addresses", () => {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  const first = anonymousWalletId(address);
  assert.equal(first, anonymousWalletId(address.toUpperCase()));
  assert.match(first, /^AA-[A-F0-9]{6}$/);
  assert.ok(!first.includes("123456"));
});

test("negative observed ROI becomes a positive reliability-shrunk anti-score", () => {
  const wallet = estimateWallet("wallet-a", Array.from({ length: 20 }, () => position(-5)));
  assert.equal(wallet.positions, 20);
  assert.equal(wallet.observedRoi, -0.1);
  assert.equal(wallet.antiScore, 0.05);
  assert.equal(wallet.confidence, "early");
});

test("small samples are shrunk more strongly toward zero", () => {
  const small = estimateWallet("small", Array.from({ length: 5 }, () => position(-5)));
  const large = estimateWallet("large", Array.from({ length: 50 }, () => position(-5)));
  assert.ok(small.antiScore < large.antiScore);
});

test("wallet ranking prefers stronger anti-scores and drops tiny samples", () => {
  const ranked = rankWallets([
    { id: "tiny", positions: 2, antiScore: 9 },
    { id: "weak", positions: 10, antiScore: 0.1 },
    { id: "strong", positions: 10, antiScore: 0.4 },
  ]);
  assert.deepEqual(ranked.map((wallet) => wallet.id), ["strong", "weak"]);
});
