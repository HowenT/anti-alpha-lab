const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export function anonymousWalletId(address) {
  let hash = 2166136261;
  for (const char of address.toLowerCase()) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return `AA-${(hash >>> 0).toString(16).slice(0, 6).toUpperCase().padStart(6, "0")}`;
}

export function estimateWallet(address, positions) {
  const valid = positions.filter((position) =>
    Number.isFinite(Number(position.realizedPnl)) &&
    Number.isFinite(Number(position.totalBought)) &&
    Number.isFinite(Number(position.avgPrice)) &&
    Number(position.totalBought) > 0 &&
    Number(position.avgPrice) > 0
  );
  const pnl = valid.reduce((sum, position) => sum + Number(position.realizedPnl), 0);
  const cost = valid.reduce(
    (sum, position) => sum + Number(position.totalBought) * Number(position.avgPrice),
    0
  );
  const observedRoi = cost > 0 ? pnl / cost : 0;
  const reliability = valid.length / (valid.length + 20);
  const shrunkRoi = observedRoi * reliability;
  const wins = valid.filter((position) => Number(position.realizedPnl) > 0).length;

  return {
    address,
    id: anonymousWalletId(address),
    positions: valid.length,
    observedRoi: clamp(observedRoi, -3, 3),
    shrunkRoi: clamp(shrunkRoi, -3, 3),
    antiScore: clamp(-shrunkRoi, -3, 3),
    winRate: valid.length ? wins / valid.length : 0,
    confidence: valid.length >= 30 ? "medium" : valid.length >= 10 ? "early" : "low",
  };
}

export function rankWallets(wallets) {
  return [...wallets]
    .filter((wallet) => wallet.positions >= 3)
    .sort((a, b) => b.antiScore - a.antiScore);
}
