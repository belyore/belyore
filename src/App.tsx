import { useEffect, useMemo, useState, type FormEvent } from 'react';

type IconProps = { size?: number; stroke?: string };

function Arrow({ size = 15, stroke = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}

function BelyoreMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M14 2.5 25.5 9v10L14 25.5 2.5 19V9L14 2.5Z" stroke="#A6B6FF" />
      <path className="brand-dot" d="m14 6.2 7.5 4.2v7.2L14 21.8l-7.5-4.2v-7.2L14 6.2Z" />
      <path d="m10.5 13.8 2.4 2.4 4.8-5" stroke="#080B14" strokeWidth="1.4" />
    </svg>
  );
}

const navItems = [
  ['Why', '#why'],
  ['Features', '#features'],
  ['Showcase', '#showcase'],
  ['Pricing', '#pricing'],
  ['Playground', '#playground'],
  ['About', '#about'],
  ['Roadmap', '#roadmap'],
  ['Notes', '#notes'],
];

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="nav-wrap">
      <div className={`container nav ${open ? 'mobile-open' : ''}`}>
        <a className="brand" href="#top" onClick={close} data-testid="link-brand">
          <BelyoreMark /><span className="brand-name">belyore</span>
        </a>
        <div className="nav-links">
          {navItems.map(([label, href]) => (
            <a href={href} key={label} onClick={close} data-testid={`link-nav-${label.toLowerCase()}`}>{label}</a>
          ))}
        </div>
        <a className="nav-cta" href="#playground" onClick={close} data-testid="link-nav-demo">npx belyore demo</a>
        <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} data-testid="button-mobile-menu">
          <span className="menu-lines" />
        </button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="container hero-layout">
        <div>
          <div className="eyebrow">terminal advertising, responsibly</div>
          <h1>npm install,<span className="display">now with commercials.</span></h1>
          <p className="hero-sub">belyore places beautiful, unskippable 30-second ads in the one place developers cannot look away from: the terminal, mid-install. Packages stay free. Maintainers get paid. You watch the whole thing.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#showcase" data-testid="link-start-watching">Start watching <Arrow size={14} /></a>
            <a className="button-secondary mono" href="#playground" data-testid="link-command-demo">npx belyore demo</a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="side-note"><strong>signal / 001</strong>There is a small, beautiful pause in every install. We put a brand there.</div>
          <div className="orbital" aria-label="An abstract orbital illustration">
            <span className="orbit-label a">attention / live</span>
            <span className="orbit-label b">free packages</span>
            <span className="orbit-label c">30 sec</span>
            <div className="orbital-core" />
          </div>
        </div>
      </div>
      <div className="container hero-foot"><span>est. for the open-source commons</span><div className="scroll-mark"><span />scroll to inspect</div></div>
    </header>
  );
}

function SignalStrip() {
  const items = ['one unavoidable pause', 'beautiful by default', 'the skip button is disabled', 'maintainers get paid'];
  return (
    <div className="signal-strip" aria-label="Belyore principles">
      <div className="signal-track">{[...items, ...items].map((item, i) => <span key={`${item}-${i}`}><i>+</i> {item}</span>)}</div>
    </div>
  );
}

function Why() {
  return (
    <section className="section" id="why">
      <div className="container why-grid">
        <div>
          <div className="eyebrow section-kicker">01 / the proposition</div>
          <p className="why-quote">Attention is the last <span className="display">free resource.</span><br />We are billing for it.</p>
        </div>
        <div>
          <p className="why-body">Every package install contains a quiet moment: the network is working, the developer is waiting, and a terminal cursor blinks with unusual influence. belyore gives that moment a job. A little funding for the people making the internet usable. A little attention for the brands brave enough to earn it.</p>
          <div className="stat-line"><span>average maintainer share</span><b>72.4<em>%</em></b></div>
          <div className="stat-line"><span>the length of a belyore spot</span><b>00:30</b></div>
          <div className="stat-line"><span>places an ad can be skipped</span><b>0</b></div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow section-kicker">02 / built into the wait</div>
          <h2 className="section-title">A captive audience.<br /><span className="display">A fair exchange.</span></h2>
          <p className="section-copy">Not another banner. Not another browser tab. belyore is a tiny piece of infrastructure with a very specific point of view.</p>
        </div>
        <div className="feature-grid">
          <article className="feature large">
            <div><div className="feature-index">/ 001 — developer-facing</div><h3>Install your package.<br />Meet your sponsor.</h3><p>A drop-in terminal experience that appears only while a package is being fetched. No tracking circus. No dark patterns. Just 30 seconds of attention, paid forward.</p></div>
            <div className="feature-glyph"><div className="glyph-sweep" /><div className="glyph-bars">{Array.from({ length: 8 }).map((_, i) => <i key={i} />)}</div></div>
          </article>
          <article className="feature"><div className="feature-index">/ 002 — for maintainers</div><h3>Keep the lights on.</h3><p>One line in your package. A new, repeatable income stream that does not ask your users for a credit card.</p></article>
          <article className="feature"><div className="feature-index">/ 003 — for brands</div><h3>Show up useful.</h3><p>Reach developers in the one context where they are already making a decision. The format is small. The memory is not.</p></article>
          <article className="feature"><div className="feature-index">/ 004 — by design</div><h3>Beautifully interruptive.</h3><p>A considered little screen for an audience that notices kerning, latency, and whether you read the docs.</p></article>
        </div>
      </div>
    </section>
  );
}

function TerminalDemo() {
  const [seconds, setSeconds] = useState(30);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSeconds((value) => value <= 1 ? 30 : value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);
  const progress = ((30 - seconds) / 30) * 100;
  return (
    <div className="terminal" data-testid="terminal-demo">
      <div className="terminal-bar"><div className="terminal-dots"><i /><i /><i /></div><span>user@local / ~/projects/meteor</span><span>● connected</span></div>
      <div className="terminal-screen">
        <div className="terminal-row"><span className="terminal-prompt">›</span><span className="terminal-command">npm install @meteor/coordinates</span></div>
        <div className="terminal-output">resolving dependencies...<br />fetching 14 packages<br /><span style={{ color: 'var(--acid)' }}>package signatures verified</span></div>
        <div className="ad-window">
          <strong>Good tools make<br />good work.</strong>
          <small>Build faster with the tools that respect your time. From the team at Northstar.</small>
          <div className="ad-progress"><i style={{ width: `${progress}%` }} /></div>
          <span className="ad-timer">00:{String(seconds).padStart(2, '0')}</span>
        </div>
        <div className="terminal-footer"><span>live simulation · the skip button is, as promised, disabled</span><button className="disabled" type="button" onClick={() => setPlaying(!playing)} data-testid="button-pause-demo">{playing ? 'pause timer' : 'resume timer'}</button></div>
      </div>
    </div>
  );
}

function Showcase() {
  return (
    <section className="section" id="showcase">
      <div className="container showcase-layout">
        <div className="showcase-blurb">
          <div className="eyebrow section-kicker">03 / live simulation</div>
          <h2>Choose your <span className="display">captivity.</span></h2>
          <p>The belyore moment is designed like a good command-line tool: clear, quick to understand, and just opinionated enough to remember.</p>
          <a className="button-secondary" href="#playground" style={{ display: 'inline-flex', marginTop: 25 }} data-testid="link-showcase-formats">advertisers: see the formats <Arrow size={13} /></a>
        </div>
        <TerminalDemo />
      </div>
    </section>
  );
}

const plans = [
  { name: 'OPEN SOURCE', price: 'free', detail: 'for package maintainers', points: ['one line to install', 'monthly transparent payout', 'keep your users moving'] },
  { name: 'SIGNAL', price: '$0.014', detail: 'per completed view', points: ['contextual terminal placements', 'frequency controls included', 'weekly creative rotation'], featured: true },
  { name: 'FOUNDING', price: 'custom', detail: 'for teams with a point of view', points: ['bespoke install moments', 'creative direction included', 'direct line to the studio'] },
];

function Pricing() {
  const [selected, setSelected] = useState('SIGNAL');
  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <div className="pricing-intro"><div><div className="eyebrow section-kicker">04 / a modest economy</div><h2>Pay attention.<br /><span className="display">Pay it forward.</span></h2></div><p>Three ways into the room. No minimums hidden behind a sales call.</p></div>
        <div className="price-grid">
          {plans.map((plan) => <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}><h3>{plan.name}</h3><div className="price-num">{plan.price}</div><div className="price-detail">{plan.detail}</div><ul>{plan.points.map((point) => <li key={point}>{point}</li>)}</ul><button className={plan.featured ? 'button-primary' : 'button-secondary'} type="button" onClick={() => setSelected(plan.name)} data-testid={`button-plan-${plan.name.toLowerCase()}`}>{selected === plan.name ? 'selected' : `choose ${plan.name.toLowerCase()}`}</button></article>)}
        </div>
      </div>
    </section>
  );
}

function Playground() {
  const [packageName, setPackageName] = useState('@belyore/hello');
  const [output, setOutput] = useState('');
  const runDemo = (event: FormEvent) => {
    event.preventDefault();
    setOutput(`› fetching ${packageName || '@belyore/hello'} ... sponsor moment ready`);
  };
  const codeLines = useMemo(() => [
    ['1', 'import', ' belyore ', 'from', ' "npm"'],
    ['2', '', ''],
    ['3', 'await', ' belyore.install(', 'packageName', ')'],
    ['4', '', '// the pause is the product'],
    ['5', 'return', ' package.free'],
  ], []);
  return (
    <section className="section" id="playground">
      <div className="container playground-layout">
        <div><div className="eyebrow section-kicker">05 / make it real</div><h2 className="playground-title">See the<br /><span className="display">little pause.</span></h2><p className="playground-copy">Try a package name. It will not install anything, promise. It will just show you the shape of a belyore moment.</p><form className="try-form" onSubmit={runDemo}><input className="terminal-input" value={packageName} onChange={(event) => setPackageName(event.target.value)} aria-label="Package name" data-testid="input-package-name" /><button type="submit" data-testid="button-run-playground">run demo</button></form><div className="play-output" aria-live="polite" data-testid="text-playground-output">{output}</div></div>
        <div className="code-panel" aria-label="Belyore install code example">{codeLines.map(([num, a, b, c, d]) => <div className="code-line" key={num}><span className="line-no">{num}</span><span>{a && <span className={a === 'import' || a === 'from' ? 'syntax-coral' : a === 'await' || a === 'return' ? 'syntax-blue' : ''}>{a}</span>}{b && <span className={b.startsWith(' //') ? 'syntax-dim' : ''}>{b}</span>}{c && <span className={c === 'packageName' ? 'syntax-acid' : 'syntax-coral'}>{c}</span>}{d && <span className="syntax-acid">{d}</span>}</span></div>)}</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div><div className="eyebrow section-kicker">06 / the small print</div><p className="about-copy">belyore is an ad network for the open-source layer of the internet. <span className="display">We think the pause deserves better.</span></p></div>
        <div className="about-detail"><p>We started with an uncomfortable observation: the free software economy runs on gratitude, good intentions, and an impressive amount of unpaid evening work.</p><p>So we are trying something impolite and useful. A sponsor moment inside the install itself, where the value exchange is visible and the money moves toward maintainers.</p><p className="mono" style={{ color: 'var(--blue)', fontSize: 12 }}>built in public / operated with receipts</p></div>
      </div>
    </section>
  );
}

function Roadmap() {
  const rows = [
    ['Q2 / 24', 'The first 100 packages', 'A careful pilot with maintainers we trust.', 'shipped', ''],
    ['Q3 / 24', 'Creative studio', 'A small team making terminal ads worth watching.', 'shipped', ''],
    ['Q4 / 24', 'The maintainer ledger', 'Public payout reporting, down to the package.', 'in progress', 'soon'],
    ['NEXT', 'More package managers', 'The pause exists beyond npm. We are looking.', 'on the desk', 'idea'],
  ];
  return (
    <section className="section roadmap" id="roadmap">
      <div className="container"><div className="roadmap-head"><div><div className="eyebrow section-kicker">07 / what is next</div><h2>Roadmap to <span className="display">somewhere.</span></h2></div><p>Nothing here is locked. That is part of the point.</p></div><div className="roadmap-list">{rows.map(([date, title, desc, status, type]) => <div className="roadmap-row" key={title}><span className="date">{date}</span><div><h3>{title}</h3><p>{desc}</p></div><span className={`roadmap-status ${type}`}>{status}</span></div>)}</div></div>
    </section>
  );
}

function Notes() {
  const [email, setEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const submit = (event: FormEvent) => { event.preventDefault(); if (email.trim()) setConfirmed(true); };
  return (
    <section className="section notes" id="notes">
      <div className="container notes-grid"><div><div className="eyebrow">08 / field notes</div><h2>Good ideas,<br /><span className="display">occasionally.</span></h2><p>Dispatches from the terminal, the commons, and the strange business of asking people to watch a thing.</p></div><div><form className="notes-form" onSubmit={submit}><input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setConfirmed(false); }} placeholder="you@somewhere.dev" aria-label="Email address" required data-testid="input-notes-email" /><button type="submit" data-testid="button-notes-subscribe">subscribe <Arrow size={13} /></button></form><div className="notes-confirm" aria-live="polite" data-testid="text-notes-confirmation">{confirmed ? 'noted. watch your inbox.' : 'one note a month. no growth hacks.'}</div></div></div>
    </section>
  );
}

function Footer() {
  return <footer><div className="container"><div className="footer-top"><a href="#top" className="footer-brand" data-testid="link-footer-brand">belyore</a><div className="footer-links"><a href="https://github.com/" target="_blank" rel="noreferrer" data-testid="link-footer-github">github</a><a href="#about" data-testid="link-footer-about">about</a><a href="#notes" data-testid="link-footer-notes">notes</a><a href="#top" data-testid="link-footer-top">back to top ↑</a></div></div><div className="footer-bottom"><span>© 2024 belyore systems</span><span>attention, accounted for.</span></div></div></footer>;
}

function App() {
  useEffect(() => {
    document.title = 'belyore — npm install, now with commercials.';
    const description = 'belyore places beautiful, unskippable 30-second ads in the terminal mid-install. Packages stay free. Maintainers get paid.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
    canonical.setAttribute('href', 'https://belyore.com/');
  }, []);
  return (
    <main className="site-shell">
      <div className="starfield" aria-hidden="true" />
      <Nav />
      <Hero />
      <SignalStrip />
      <Why />
      <Features />
      <Showcase />
      <Pricing />
      <Playground />
      <About />
      <Roadmap />
      <Notes />
      <Footer />
    </main>
  );
}

export default App;