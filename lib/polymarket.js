import { estimateWallet, rankWallets } from "./anti-alpha.js";

const API = "https://data-api.polymarket.com";

async function getJson(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "anti-alpha-lab/0.1" },
  });
  if (!response.ok) throw new Error(`Public data request failed: ${response.status}`);
  return response.json();
}

export async function buildPublicSnapshot() {
  const recent = await getJson(`${API}/trades?limit=160&takerOnly=true`);
  const candidateAddresses = [];
  for (const trade of recent) {
    if (trade.proxyWallet && !candidateAddresses.includes(trade.proxyWallet)) {
      candidateAddresses.push(trade.proxyWallet);
    }
    if (candidateAddresses.length === 20) break;
  }

  const histories = await Promise.allSettled(
    candidateAddresses.map((address) =>
      getJson(
        `${API}/closed-positions?user=${address}&limit=50&sortBy=TIMESTAMP&sortDirection=DESC`
      )
    )
  );

  const scored = candidateAddresses.map((address, index) => {
    const result = histories[index];
    return estimateWallet(address, result.status === "fulfilled" ? result.value : []);
  });
  const ranked = rankWallets(scored);
  const candidateMap = new Map(ranked.slice(0, 6).map((wallet) => [wallet.address, wallet.id]));
  const signals = recent
    .filter((trade) => candidateMap.has(trade.proxyWallet))
    .slice(0, 6)
    .map((trade) => ({
      walletId: candidateMap.get(trade.proxyWallet),
      side: trade.side,
      outcome: trade.outcome,
      price: Number(trade.price),
      size: Number(trade.size),
      title: trade.title,
    }));

  return {
    generatedAt: new Date().toISOString(),
    mode: "in-sample-watchlist",
    screenedWallets: candidateAddresses.length,
    eligibleWallets: ranked.length,
    closedPositions: ranked.reduce((sum, wallet) => sum + wallet.positions, 0),
    negativeWallets: ranked.filter((wallet) => wallet.antiScore > 0).length,
    wallets: ranked.slice(0, 8).map(({ address: _address, shrunkRoi: _shrunkRoi, ...wallet }) => wallet),
    signals,
    note:
      "Ranks use each wallet's most recent 50 closed positions and remain descriptive and in-sample. Anti-score is the negative of reliability-shrunk observed ROI, not a forecast.",
  };
}
