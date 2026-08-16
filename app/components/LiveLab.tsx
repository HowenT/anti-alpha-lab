"use client";

import { useEffect, useState } from "react";

type Wallet = {
  id: string;
  positions: number;
  observedRoi: number;
  antiScore: number;
  winRate: number;
  confidence: string;
};

type Signal = {
  walletId: string;
  side: string;
  outcome: string;
  price: number;
  size: number;
  title: string;
};

type Snapshot = {
  generatedAt: string;
  mode: string;
  screenedWallets: number;
  eligibleWallets: number;
  closedPositions: number;
  negativeWallets: number;
  wallets: Wallet[];
  signals: Signal[];
  note: string;
};

const EMPTY: Snapshot = {
  generatedAt: "",
  mode: "warming-up",
  screenedWallets: 0,
  eligibleWallets: 0,
  closedPositions: 0,
  negativeWallets: 0,
  wallets: [],
  signals: [],
  note: "The first public wallet snapshot is loading.",
};

const pct = (value: number) =>
  new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 1 }).format(value);

export function LiveLab() {
  const [data, setData] = useState<Snapshot>(EMPTY);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      for (const url of ["/api/anti-alpha", "/data/snapshot.json"]) {
        try {
          const response = await fetch(url);
          if (!response.ok) continue;
          const snapshot = (await response.json()) as Snapshot;
          if (active) {
            setData(snapshot);
            setIsLive(url.startsWith("/api/"));
          }
          return;
        } catch {
          // Fall through to the checked-in public snapshot.
        }
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  return (
    <section className="lab-section" id="lab">
      <div className="lab-inner">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PUBLIC WALLET WATCHLIST · V0.1</p>
            <h2>Who is worth<br />betting against?</h2>
          </div>
          <span className={isLive ? "status-badge live" : "status-badge"}>
            {isLive ? "Live API snapshot" : "Checked public snapshot"}
          </span>
        </div>

        <div className="metric-grid">
          <div className="metric"><span className="metric-label">Wallets screened</span><strong className="metric-value">{data.screenedWallets || "—"}</strong><span className="metric-note">recent public traders</span></div>
          <div className="metric"><span className="metric-label">Eligible histories</span><strong className="metric-value">{data.eligibleWallets || "—"}</strong><span className="metric-note">minimum 3 resolved positions</span></div>
          <div className="metric"><span className="metric-label">Positions scored</span><strong className="metric-value">{data.closedPositions || "—"}</strong><span className="metric-note">public closed positions</span></div>
          <div className="metric"><span className="metric-label">Paper index</span><strong className="metric-value">WARMING UP</strong><span className="metric-note">no out-of-sample claim yet</span></div>
        </div>

        <div className="lab-grid">
          <div className="panel">
            <div className="panel-header"><h3>Anti-alpha candidates</h3><span>SHRUNK ROI PROXY · DESC</span></div>
            {data.wallets.length ? (
              <table className="wallet-table">
                <thead><tr><th>Anon ID</th><th>ROI proxy</th><th>Positions</th><th>Anti-score</th><th>Confidence</th></tr></thead>
                <tbody>
                  {data.wallets.map((wallet) => (
                    <tr key={wallet.id}>
                      <td><span className="wallet-id">{wallet.id}</span></td>
                      <td className={wallet.observedRoi < 0 ? "negative" : "positive"}>{pct(wallet.observedRoi)}</td>
                      <td>{wallet.positions}</td>
                      <td className={wallet.antiScore > 0 ? "negative" : ""}>{pct(wallet.antiScore)}</td>
                      <td><span className="confidence">{wallet.confidence}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : <div className="empty-state">Scanning public histories…</div>}
          </div>

          <div className="panel">
            <div className="panel-header"><h3>Recent signal tape</h3><span>OBSERVED · NOT TRADED</span></div>
            {data.signals.length ? (
              <ul className="signal-list">
                {data.signals.map((signal, index) => (
                  <li key={signal.walletId + signal.title + index}>
                    <div className="signal-top"><span>{signal.walletId} · {signal.side} {signal.outcome}</span><span>@ {signal.price.toFixed(2)}</span></div>
                    <p className="signal-title">{signal.title}</p>
                  </li>
                ))}
              </ul>
            ) : <div className="empty-state">No candidate-wallet trades in this snapshot.</div>}
          </div>
        </div>
        <p className="data-note">
          Snapshot: {data.generatedAt ? new Date(data.generatedAt).toLocaleString("en-GB", { timeZone: "UTC" }) + " UTC" : "pending"}.
          {" "}{data.note} Wallet labels are one-way anonymous research IDs; real-world identity is never inferred.
        </p>
      </div>
    </section>
  );
}
