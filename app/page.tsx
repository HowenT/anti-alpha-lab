import { LiveLab } from "./components/LiveLab";

export default function Home() {
  return (
    <main>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Anti-Alpha Lab home">
          <span className="brand-mark">A↘</span>
          <span>ANTI-ALPHA LAB</span>
        </a>
        <div className="nav-links">
          <a href="#lab">Live lab</a>
          <a href="#method">Method</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-pill" href="https://github.com/HowenT/anti-alpha-lab" target="_blank" rel="noreferrer">
          OPEN SOURCE ↗
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot" /> LIVE PAPER EXPERIMENT · 反指实验室</p>
          <h1>
            Can the internet&apos;s
            <span className="scribble"> worst traders </span>
            become a quant factor?
          </h1>
          <p className="hero-sub">
            We screen public prediction-market transactions for persistent negative skill,
            invert the signals after a realistic delay, and publish what survives. No real
            money. No hidden backtest. No deleting the embarrassing weeks.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#lab">SEE THE LIVE WATCHLIST ↓</a>
            <a className="button button-light" href="#method">READ THE METHOD</a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Experiment card">
          <div className="tape tape-one">WEAPONISED CURIOSITY</div>
          <div className="card-number">01</div>
          <p className="card-kicker">OPEN EXPERIMENT</p>
          <h2>The Anti-Alpha Index</h2>
          <p>
            A delayed, cost-aware paper portfolio that does the opposite of wallets
            with historically negative, reliability-adjusted returns.
          </p>
          <div className="stamp">PAPER ONLY</div>
        </aside>
      </section>

      <div className="ticker" aria-label="Project principles">
        <div>
          <span>PUBLIC DATA</span><b>✦</b><span>ZERO REAL CAPITAL</span><b>✦</b>
          <span>DELAYED EXECUTION</span><b>✦</b><span>COST-AWARE</span><b>✦</b>
          <span>FAILURES PUBLISHED</span><b>✦</b><span>PUBLIC DATA</span><b>✦</b>
          <span>ZERO REAL CAPITAL</span><b>✦</b><span>DELAYED EXECUTION</span>
        </div>
      </div>

      <LiveLab />

      <section className="method-section" id="method">
        <div className="section-heading">
          <p className="eyebrow">THE BORING PART THAT MAKES IT REAL</p>
          <h2>Clickbait in front.<br />Quant hygiene in back.</h2>
        </div>
        <div className="method-grid">
          <article className="method-card lime">
            <span>01</span><h3>Observe</h3>
            <p>Read public trades and resolved positions. Wallet addresses are immediately replaced with anonymous research IDs.</p>
          </article>
          <article className="method-card blue">
            <span>02</span><h3>Shrink</h3>
            <p>Estimate wallet returns, then shrink noisy small-sample extremes toward zero. Three bad bets do not make an oracle in reverse.</p>
          </article>
          <article className="method-card coral">
            <span>03</span><h3>Invert</h3>
            <p>Only wallets classified in a prior window can create a contrarian signal. Execution is delayed and charged a cost budget.</p>
          </article>
          <article className="method-card cream">
            <span>04</span><h3>Publish</h3>
            <p>Track the paper portfolio forward. Profits, losses, broken hypotheses and method changes stay visible.</p>
          </article>
        </div>

        <div className="reality-check">
          <div>
            <p className="eyebrow">CURRENT LIMITATION</p>
            <h3>Version 0.1 is a watchlist, not proof of alpha.</h3>
          </div>
          <p>
            The first release ranks recent wallets using observed resolved positions. A
            genuine out-of-sample claim begins only after a wallet is classified using past
            data and followed through a future evaluation window. Until then, the index is
            explicitly labelled <strong>warming up</strong>.
          </p>
        </div>
      </section>

      <section className="about-section" id="about">
        <div>
          <p className="eyebrow">BUILT IN PUBLIC BY</p>
          <h2>Howen Tong</h2>
        </div>
        <div className="about-copy">
          <p>
            Machine learning and quantitative software engineer. I turn weird internet
            observations into reproducible experiments, then publish enough evidence for
            strangers to attack the result.
          </p>
          <div className="social-links">
            <a href="https://github.com/HowenT/anti-alpha-lab" target="_blank" rel="noreferrer">PROJECT GITHUB ↗</a>
            <a href="https://linkedin.com/in/howentong" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          </div>
        </div>
      </section>

      <footer>
        <span>ANTI-ALPHA LAB · 2026</span>
        <span>Research experiment. Not financial advice.</span>
        <a href="https://docs.polymarket.com/market-data/overview" target="_blank" rel="noreferrer">
          DATA: PUBLIC POLYMARKET API ↗
        </a>
      </footer>
    </main>
  );
}
