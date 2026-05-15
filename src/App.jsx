import { useState, useEffect, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

/* ─── colour tokens ────────────────────────────────────────── */
const C = {
  navy: "#0B1929",
  navyMid: "#142236",
  blue: "#1B4FD8",
  blueSoft: "#E8EFFE",
  blueLight: "#EEF2FF",
  gold: "#B8924A",
  goldLight: "#FDF4E7",
  green: "#0D9E6A",
  greenLight: "#E6F7F2",
  red: "#D63B3B",
  redLight: "#FEF0F0",
  amber: "#E5961A",
  amberLight: "#FFF7E6",
  text: "#0B1929",
  textMid: "#3A4A5C",
  textSoft: "#6B7A8D",
  border: "#E2E8F2",
  surface: "#F7F9FD",
  white: "#FFFFFF",
};

/* ─── data ──────────────────────────────────────────────────── */
const activityData = [
  { m: "Aug", contracts: 4, risks: 2 }, { m: "Sep", contracts: 7, risks: 3 },
  { m: "Oct", contracts: 6, risks: 1 }, { m: "Nov", contracts: 12, risks: 5 },
  { m: "Dec", contracts: 9, risks: 2 }, { m: "Jan", contracts: 16, risks: 3 },
  { m: "Feb", contracts: 20, risks: 4 }, { m: "Mar", contracts: 18, risks: 2 },
];

const compData = [
  { name: "Smart Agreements", score: 97 }, { name: "Ironclad", score: 71 },
  { name: "DocuSign", score: 42 }, { name: "PandaDoc", score: 38 }, { name: "Manual", score: 11 },
];

const compRows = [
  { feature: "Legally-binding e-signatures", sa: true, ds: true, pd: true, manual: false },
  { feature: "Contract creation & templates", sa: true, ds: false, pd: true, manual: false },
  { feature: "AI clause analysis", sa: true, ds: false, pd: false, manual: false },
  { feature: "Risk & penalty detection", sa: true, ds: false, pd: false, manual: false },
  { feature: "Multi-perspective AI reasoning", sa: true, ds: false, pd: false, manual: false },
  { feature: "Renewal & deadline tracking", sa: true, ds: false, pd: "partial", manual: false },
  { feature: "Post-signature intelligence", sa: true, ds: false, pd: false, manual: false },
  { feature: "Obligation monitoring", sa: true, ds: false, pd: false, manual: false },
  { feature: "Actionable next steps", sa: true, ds: false, pd: false, manual: false },
  { feature: "Plain-English summaries", sa: true, ds: false, pd: false, manual: false },
];

const useCases = [
  {
    role: "Startup Founder",
    avatar: "SF",
    color: C.blue,
    story: "We signed a SaaS tool with an auto-renewal clause buried on page 11. It renewed at 3× the original price. Smart Agreements flagged that clause on upload—now I see every risk before I sign.",
    tag: "Vendor contracts",
  },
  {
    role: "Agency Owner",
    avatar: "AO",
    color: C.green,
    story: "Managing 40+ client contracts used to mean a messy spreadsheet. Now every renewal alert, payment milestone, and obligation shows up in one dashboard. I recovered $18K from missed deliverable clauses alone.",
    tag: "Client agreements",
  },
  {
    role: "Operations Lead",
    avatar: "OL",
    color: C.gold,
    story: "Our legal team reviews big deals, but the hundred smaller vendor contracts? Nobody watched them. Smart Agreements does. It caught a liability clause that would've exposed us to unlimited indemnity.",
    tag: "SMB operations",
  },
];

/* ─── helpers ───────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimCount({ target, suffix = "", duration = 1800 }) {
  const [val, setVal] = useState(0);
  const [ref, vis] = useInView(0.5);
  useEffect(() => {
    if (!vis) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [vis, target, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

/* ─── SVG illustrations ─────────────────────────────────────── */
function DocIllustration() {
  return (
    <svg viewBox="0 0 420 340" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <style>{`
        @keyframes scanLine { 0%{transform:translateY(0)} 100%{transform:translateY(200px)} }
        @keyframes pulse2 { 0%,100%{opacity:0.3} 50%{opacity:1} }
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes appear { from{opacity:0;transform:translateX(16px)} to{opacity:1;transform:translateX(0)} }
        .scan { animation: scanLine 2.4s ease-in-out infinite alternate; }
        .pulse { animation: pulse2 2s ease-in-out infinite; }
        .doc1 { animation: float1 4s ease-in-out infinite; }
        .doc2 { animation: float2 5s ease-in-out infinite 0.5s; }
        .appear1 { animation: appear 0.6s ease-out 0.4s both; }
        .appear2 { animation: appear 0.6s ease-out 0.9s both; }
        .appear3 { animation: appear 0.6s ease-out 1.3s both; }
      `}</style>

      {/* main document */}
      <g className="doc1">
        <rect x="90" y="30" width="180" height="240" rx="10" fill={C.white} stroke={C.border} strokeWidth="1.5"/>
        <rect x="105" y="52" width="100" height="6" rx="3" fill={C.navy} opacity="0.85"/>
        <rect x="105" y="68" width="148" height="4" rx="2" fill={C.border}/>
        <rect x="105" y="78" width="130" height="4" rx="2" fill={C.border}/>
        <rect x="105" y="88" width="142" height="4" rx="2" fill={C.border}/>
        {/* highlighted clause */}
        <rect x="105" y="104" width="148" height="24" rx="4" fill="#FFF3CD"/>
        <rect x="109" y="109" width="120" height="4" rx="2" fill="#B8924A" opacity="0.8"/>
        <rect x="109" y="118" width="90" height="4" rx="2" fill="#B8924A" opacity="0.6"/>
        <rect x="105" y="136" width="130" height="4" rx="2" fill={C.border}/>
        <rect x="105" y="146" width="148" height="4" rx="2" fill={C.border}/>
        <rect x="105" y="156" width="110" height="4" rx="2" fill={C.border}/>
        {/* red flagged clause */}
        <rect x="105" y="170" width="148" height="24" rx="4" fill="#FEE2E2"/>
        <rect x="109" y="175" width="110" height="4" rx="2" fill="#D63B3B" opacity="0.8"/>
        <rect x="109" y="184" width="80" height="4" rx="2" fill="#D63B3B" opacity="0.5"/>
        <rect x="105" y="202" width="140" height="4" rx="2" fill={C.border}/>
        <rect x="105" y="212" width="120" height="4" rx="2" fill={C.border}/>
        {/* signature line */}
        <line x1="105" y1="240" x2="195" y2="240" stroke={C.navy} strokeWidth="1" strokeDasharray="4 2"/>
        <rect x="220" y="232" width="44" height="16" rx="8" fill={C.blue}/>
        <rect x="226" y="238" width="32" height="4" rx="2" fill="white" opacity="0.9"/>
        {/* scan line */}
        <rect className="scan" x="90" y="30" width="180" height="3" rx="1" fill={C.blue} opacity="0.35"/>
      </g>

      {/* floating card: Risk Alert */}
      <g className="appear1">
        <rect x="240" y="44" width="148" height="62" rx="10" fill={C.white} stroke={C.border} strokeWidth="1.5" style={{ filter: "drop-shadow(0 8px 24px rgba(11,25,41,0.12))" }}/>
        <rect x="254" y="56" width="6" height="6" rx="3" fill={C.red} className="pulse"/>
        <text x="266" y="62" fontSize="10" fontWeight="600" fill={C.red} fontFamily="DM Sans, sans-serif">Risk Detected</text>
        <text x="254" y="75" fontSize="9" fill={C.textMid} fontFamily="DM Sans, sans-serif">Auto-renewal clause found</text>
        <text x="254" y="87" fontSize="9" fill={C.textSoft} fontFamily="DM Sans, sans-serif">Clause 8.3 · High severity</text>
        <rect x="319" y="83" width="52" height="14" rx="7" fill={C.redLight}/>
        <text x="345" y="93" fontSize="8" fill={C.red} fontWeight="600" textAnchor="middle" fontFamily="DM Sans, sans-serif">Review now</text>
      </g>

      {/* floating card: Deadline */}
      <g className="appear2">
        <rect x="240" y="120" width="148" height="62" rx="10" fill={C.white} stroke={C.border} strokeWidth="1.5" style={{ filter: "drop-shadow(0 8px 24px rgba(11,25,41,0.10))" }}/>
        <rect x="254" y="132" width="6" height="6" rx="3" fill={C.amber}/>
        <text x="266" y="138" fontSize="10" fontWeight="600" fill={C.amber} fontFamily="DM Sans, sans-serif">Renewal in 14 days</text>
        <text x="254" y="151" fontSize="9" fill={C.textMid} fontFamily="DM Sans, sans-serif">AWS Enterprise Agreement</text>
        <text x="254" y="163" fontSize="9" fill={C.textSoft} fontFamily="DM Sans, sans-serif">₹8.4L · Jun 14, 2026</text>
        <rect x="254" y="170" width="118" height="4" rx="2" fill={C.border}/>
        <rect x="254" y="170" width="72" height="4" rx="2" fill={C.amber}/>
      </g>

      {/* floating card: Insight */}
      <g className="appear3">
        <rect x="240" y="196" width="148" height="62" rx="10" fill={C.white} stroke={C.border} strokeWidth="1.5" style={{ filter: "drop-shadow(0 8px 24px rgba(11,25,41,0.08))" }}/>
        <rect x="254" y="208" width="6" height="6" rx="3" fill={C.green}/>
        <text x="266" y="214" fontSize="10" fontWeight="600" fill={C.green} fontFamily="DM Sans, sans-serif">Obligation met</text>
        <text x="254" y="227" fontSize="9" fill={C.textMid} fontFamily="DM Sans, sans-serif">Payment confirmed · Acme Corp</text>
        <text x="254" y="239" fontSize="9" fill={C.textSoft} fontFamily="DM Sans, sans-serif">All clear — next due Aug 1</text>
        <rect x="254" y="248" width="32" height="4" rx="2" fill={C.greenLight}/>
        <rect x="254" y="248" width="32" height="4" rx="2" fill={C.green} opacity="0.6"/>
      </g>

      {/* second document (background) */}
      <g className="doc2" opacity="0.5">
        <rect x="40" y="80" width="130" height="170" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1"/>
        <rect x="52" y="96" width="70" height="5" rx="2" fill={C.navyMid} opacity="0.4"/>
        <rect x="52" y="108" width="106" height="3" rx="1.5" fill={C.border}/>
        <rect x="52" y="116" width="90" height="3" rx="1.5" fill={C.border}/>
        <rect x="52" y="124" width="100" height="3" rx="1.5" fill={C.border}/>
      </g>
    </svg>
  );
}

function RiskGauge({ score = 78 }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const full = circ * 0.75;
  const fill = full * (score / 100);
  const color = score >= 75 ? C.green : score >= 45 ? C.amber : C.red;
  return (
    <svg viewBox="0 0 140 110" style={{ width: 140, height: 110 }}>
      <circle cx="70" cy="78" r={r} fill="none" stroke={C.border} strokeWidth="10"
        strokeDasharray={`${full} ${circ}`} strokeDashoffset={-circ * 0.125} strokeLinecap="round"/>
      <circle cx="70" cy="78" r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={`${fill} ${circ - fill}`} strokeDashoffset={-circ * 0.125} strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1s ease, stroke 0.5s" }}/>
      <text x="70" y="72" textAnchor="middle" fontSize="22" fontWeight="700" fill={C.navy} fontFamily="Playfair Display, serif">{score}</text>
      <text x="70" y="86" textAnchor="middle" fontSize="10" fill={C.textSoft} fontFamily="DM Sans, sans-serif">Health Score</text>
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" style={{ width: 48, height: 48 }}>
      <path d="M24 4L6 11v12c0 11 7.7 21.3 18 24 10.3-2.7 18-13 18-24V11L24 4z" fill={C.blueSoft} stroke={C.blue} strokeWidth="1.5"/>
      <path d="M16 24l5 5 11-11" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function TimelineIllustration() {
  const events = [
    { x: 60, label: "Signed", sub: "Mar 1", color: C.green, done: true },
    { x: 180, label: "Payment", sub: "Apr 1", color: C.blue, done: true },
    { x: 300, label: "Review", sub: "Jun 1", color: C.amber, done: false },
    { x: 420, label: "Renewal", sub: "Sep 1", color: C.red, done: false },
  ];
  return (
    <svg viewBox="0 0 480 80" fill="none" style={{ width: "100%" }}>
      <line x1="40" y1="36" x2="440" y2="36" stroke={C.border} strokeWidth="2"/>
      {events.map((e, i) => (
        <g key={i}>
          <circle cx={e.x} cy="36" r="12" fill={e.done ? e.color : C.white} stroke={e.color} strokeWidth="2"/>
          {e.done
            ? <path d={`M${e.x - 5} 36 l3 4 6-8`} stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
            : <circle cx={e.x} cy="36" r="4" fill={e.color}/>}
          <text x={e.x} y="58" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.navy} fontFamily="DM Sans,sans-serif">{e.label}</text>
          <text x={e.x} y="70" textAnchor="middle" fontSize="9" fill={C.textSoft} fontFamily="DM Sans,sans-serif">{e.sub}</text>
        </g>
      ))}
      {events.slice(0, 3).map((e, i) => (
        <line key={i} x1={events[i].x + 12} y1="36" x2={events[i + 1].x - 12} y2="36"
          stroke={events[i].done && events[i+1].done ? C.green : C.border} strokeWidth="2"/>
      ))}
    </svg>
  );
}

/* ─── sections ──────────────────────────────────────────────── */
function Navbar({ scrolled }) {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: C.navy, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 14V4l5-2 5 2v10l-5 2-5-2z" stroke="white" strokeWidth="1.4"/>
              <path d="M6 8h6M6 11h4" stroke={C.gold} strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "Playfair Display, serif", fontSize: 20, fontWeight: 700, color: C.navy }}>Smart Agreements</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {["Features", "How it works", "Pricing"].map(l => (
            <a key={l} href="#" style={{ fontSize: 14, fontFamily: "DM Sans, sans-serif", color: C.textMid, textDecoration: "none", fontWeight: 500 }}>{l}</a>
          ))}
          <button style={{ padding: "9px 22px", background: C.navy, color: "white", borderRadius: 8, fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "DM Sans, sans-serif", letterSpacing: "0.02em" }}>
            Get Early Access
          </button>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section style={{ paddingTop: 120, paddingBottom: 80, background: `linear-gradient(165deg, ${C.blueLight} 0%, white 50%, ${C.goldLight} 100%)`, position: "relative", overflow: "hidden" }}>
      {/* background grid */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke={C.navy} strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", background: C.blueLight, borderRadius: 100, border: `1px solid ${C.blueSoft}`, marginBottom: 24 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.blue, animation: "pulse 2s infinite" }}/>
            <span style={{ fontSize: 12, fontWeight: 600, color: C.blue, fontFamily: "DM Sans, sans-serif", letterSpacing: "0.04em", textTransform: "uppercase" }}>Now in Early Access</span>
          </div>
          <h1 style={{ fontFamily: "Playfair Display, serif", fontSize: 58, fontWeight: 800, color: C.navy, lineHeight: 1.08, marginBottom: 24, letterSpacing: "-0.02em" }}>
            Contracts that work<br />
            <span style={{ color: C.blue }}>for you,</span> not against&nbsp;you
          </h1>
          <p style={{ fontSize: 18, color: C.textMid, lineHeight: 1.7, marginBottom: 36, fontFamily: "DM Sans, sans-serif", maxWidth: 480 }}>
            Create, sign, and manage every agreement with built-in AI intelligence. Understand what you signed, what it costs, and what you need to do next—without a lawyer on call.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 40 }}>
            <button style={{ padding: "14px 28px", background: C.navy, color: "white", borderRadius: 10, fontSize: 15, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "DM Sans, sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
              Start Free — No Card Needed
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button style={{ padding: "14px 22px", background: "white", color: C.navy, borderRadius: 10, fontSize: 15, fontWeight: 600, border: `1.5px solid ${C.border}`, cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>
              See how it works ↓
            </button>
          </div>
          <div style={{ display: "flex", gap: 32 }}>
            {[["10K+", "Clauses analysed"], ["$2.1M", "Recovered value"], ["99.2%", "Accuracy rate"]].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: 26, fontWeight: 700, color: C.navy }}>{v}</div>
                <div style={{ fontSize: 12, color: C.textSoft, fontFamily: "DM Sans, sans-serif", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", height: 380 }}>
          <DocIllustration />
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const [ref, vis] = useInView();
  const items = [
    { icon: "⏰", value: 73, suffix: "%", label: "of SMBs miss at least one contract deadline per year", color: C.red },
    { icon: "💸", value: 50, suffix: "K+", label: "average annual loss from unmanaged contracts, per company", color: C.amber },
    { icon: "📄", value: 3, suffix: "hrs", label: "average time to manually review a single complex contract", color: C.blue },
    { icon: "🔍", value: 91, suffix: "%", label: "of risky clauses go unnoticed at the point of signing", color: C.navy },
  ];
  return (
    <section style={{ background: C.navy, padding: "80px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }} ref={ref}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ color: C.gold, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 12 }}>The hidden cost of ignorance</p>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 42, fontWeight: 700, color: "white", lineHeight: 1.2 }}>Most businesses don't know<br />what they've agreed to</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {items.map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: "32px 24px", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 28, marginBottom: 16 }}>{item.icon}</div>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: 40, fontWeight: 800, color: item.color, marginBottom: 12 }}>
                {vis ? <AnimCount target={item.value} suffix={item.suffix} /> : `0${item.suffix}`}
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, fontFamily: "DM Sans, sans-serif", margin: 0 }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardSection() {
  return (
    <section style={{ padding: "96px 32px", background: C.surface }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ color: C.blue, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 12 }}>One intelligent workspace</p>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 42, fontWeight: 700, color: C.navy, lineHeight: 1.2, marginBottom: 16 }}>Everything in one place.<br />Nothing slips through.</h2>
          <p style={{ fontSize: 17, color: C.textMid, maxWidth: 560, margin: "0 auto", fontFamily: "DM Sans, sans-serif", lineHeight: 1.7 }}>Your contract dashboard gives you a real-time view of obligations, risks, deadlines, and opportunities—simplified into clear, actionable insights.</p>
        </div>

        {/* Dashboard mockup */}
        <div style={{ background: C.white, borderRadius: 20, border: `1px solid ${C.border}`, overflow: "hidden", boxShadow: "0 32px 80px rgba(11,25,41,0.10)" }}>
          {/* top bar */}
          <div style={{ background: C.navy, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {["#F97066", "#F4BF4F", "#6CE89E"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }}/>)}
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", fontFamily: "DM Sans, sans-serif" }}>app.smartagreements.io — Dashboard</div>
            <div style={{ width: 80 }}/>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: 500 }}>
            {/* sidebar */}
            <div style={{ background: "#F0F4FA", borderRight: `1px solid ${C.border}`, padding: "20px 0" }}>
              {[
                { label: "Dashboard", icon: "⬛", active: true },
                { label: "All Contracts", icon: "📋", active: false },
                { label: "Deadlines", icon: "📅", active: false },
                { label: "Risks", icon: "🔴", active: false },
                { label: "Obligations", icon: "✅", active: false },
                { label: "Create New", icon: "✨", active: false },
              ].map(({ label, icon, active }) => (
                <div key={label} style={{ padding: "10px 20px", background: active ? C.blueSoft : "transparent", borderRight: active ? `3px solid ${C.blue}` : "none", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 14 }}>{icon}</span>
                  <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: active ? C.blue : C.textMid, fontFamily: "DM Sans, sans-serif" }}>{label}</span>
                </div>
              ))}
              <div style={{ margin: "20px 16px 0", padding: "14px 16px", background: C.goldLight, borderRadius: 10, border: `1px solid #F0D9A8` }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: C.gold, marginBottom: 6, fontFamily: "DM Sans, sans-serif" }}>🔔 2 RENEWALS SOON</div>
                <div style={{ fontSize: 11, color: "#7A5C2A", lineHeight: 1.5, fontFamily: "DM Sans, sans-serif" }}>AWS contract in 14 days. Slack Pro in 28 days.</div>
              </div>
            </div>

            {/* main content */}
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: C.navy, fontFamily: "Playfair Display, serif" }}>Good morning, Arjun</div>
                  <div style={{ fontSize: 13, color: C.textSoft, fontFamily: "DM Sans, sans-serif" }}>3 things need your attention today</div>
                </div>
                <button style={{ padding: "8px 16px", background: C.blue, color: "white", borderRadius: 7, fontSize: 12, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>+ Upload Contract</button>
              </div>

              {/* stat row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
                {[
                  { label: "Active Contracts", value: "24", change: "+3", color: C.blue },
                  { label: "Risks Found", value: "6", change: "↑2 new", color: C.red },
                  { label: "Due This Month", value: "4", change: "2 urgent", color: C.amber },
                  { label: "Health Score", value: "78", change: "Good", color: C.green },
                ].map(s => (
                  <div key={s.label} style={{ background: C.surface, borderRadius: 10, padding: "14px 16px", border: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 11, color: C.textSoft, fontFamily: "DM Sans, sans-serif", marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: C.navy, fontFamily: "Playfair Display, serif" }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: s.color, fontWeight: 600, fontFamily: "DM Sans, sans-serif", marginTop: 4 }}>{s.change}</div>
                  </div>
                ))}
              </div>

              {/* chart + timeline */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div style={{ background: C.surface, borderRadius: 10, padding: "16px", border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.navy, marginBottom: 12, fontFamily: "DM Sans, sans-serif" }}>Contract Activity</div>
                  <ResponsiveContainer width="100%" height={100}>
                    <AreaChart data={activityData}>
                      <defs>
                        <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={C.blue} stopOpacity={0.2}/>
                          <stop offset="95%" stopColor={C.blue} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="m" tick={{ fontSize: 9, fill: C.textSoft }} axisLine={false} tickLine={false}/>
                      <Tooltip contentStyle={{ fontSize: 11, borderRadius: 6 }}/>
                      <Area type="monotone" dataKey="contracts" stroke={C.blue} strokeWidth={2} fill="url(#grad1)"/>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ background: C.surface, borderRadius: 10, padding: "16px", border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.navy, marginBottom: 12, fontFamily: "DM Sans, sans-serif" }}>Upcoming Timeline</div>
                  <TimelineIllustration />
                  <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                    {[["#0D9E6A","Done"],["#E5961A","Due soon"],["#D63B3B","At risk"]].map(([c,l]) => (
                      <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <div style={{ width: 7, height: 7, borderRadius: "50%", background: c }}/>
                        <span style={{ fontSize: 10, color: C.textSoft, fontFamily: "DM Sans, sans-serif" }}>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* contract rows */}
              <div style={{ background: C.surface, borderRadius: 10, border: `1px solid ${C.border}`, overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 80px", gap: 8 }}>
                  {["Contract", "Type", "Expires", "Risk", "Status"].map(h => (
                    <div key={h} style={{ fontSize: 10, fontWeight: 700, color: C.textSoft, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "DM Sans, sans-serif" }}>{h}</div>
                  ))}
                </div>
                {[
                  { name: "AWS Enterprise 2025", type: "Vendor", exp: "Jun 14", risk: "Medium", status: "Active", rColor: C.amber },
                  { name: "Acme Corp — MSA", type: "Client", exp: "Aug 1", risk: "Low", status: "Active", rColor: C.green },
                  { name: "OpenAI API Terms", type: "SaaS", exp: "Jul 30", risk: "High", status: "⚠ Review", rColor: C.red },
                ].map((r, i) => (
                  <div key={i} style={{ padding: "12px 16px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 80px", gap: 8, borderBottom: i < 2 ? `1px solid ${C.border}` : "none", alignItems: "center" }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.navy, fontFamily: "DM Sans, sans-serif" }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: C.textSoft, fontFamily: "DM Sans, sans-serif" }}>{r.type}</span>
                    <span style={{ fontSize: 11, color: C.textMid, fontFamily: "DM Sans, sans-serif" }}>{r.exp}</span>
                    <span style={{ fontSize: 10, fontWeight: 700, color: r.rColor, fontFamily: "DM Sans, sans-serif" }}>{r.risk}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: r.rColor, fontFamily: "DM Sans, sans-serif" }}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      num: "01", title: "Upload or create your contract",
      desc: "Drag in any existing PDF, Word doc, or email agreement. Or start fresh with our smart templates tailored to your industry and use case.",
      detail: "Supports PDFs, DOCX, scanned documents, and even images of signed paper contracts.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" style={{ width: 64, height: 64 }}>
          <rect x="8" y="8" width="48" height="48" rx="8" fill={C.blueLight}/>
          <path d="M20 40V24h24v16H20z" fill="white" stroke={C.blue} strokeWidth="1.5"/>
          <path d="M32 20v10M28 26l4-6 4 6" stroke={C.blue} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="24" y="30" width="16" height="2" rx="1" fill={C.blue} opacity="0.4"/>
          <rect x="24" y="34" width="12" height="2" rx="1" fill={C.blue} opacity="0.4"/>
        </svg>
      ),
    },
    {
      num: "02", title: "AI analyses every clause",
      desc: "Our multi-perspective AI reads your contract from multiple angles—yours, your counterparty's, a lawyer's. It flags risks, extracts obligations, and surfaces what matters.",
      detail: "Understands context: who you are, what the contract is for, and what you need to watch.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" style={{ width: 64, height: 64 }}>
          <rect x="8" y="8" width="48" height="48" rx="8" fill="#FFF3E6"/>
          <circle cx="32" cy="32" r="12" fill="white" stroke={C.gold} strokeWidth="1.5"/>
          <path d="M27 32c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5z" stroke={C.gold} strokeWidth="1.5"/>
          <circle cx="32" cy="32" r="2" fill={C.gold}/>
          <path d="M32 16v4M32 44v4M16 32h4M44 32h4" stroke={C.gold} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
    {
      num: "03", title: "Sign with full clarity",
      desc: "Execute with legally-binding e-signatures after seeing exactly what you're agreeing to. Multi-party workflows. Audit trail. Mobile-friendly.",
      detail: "Every signature stored with timestamp, IP, and identity verification.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" style={{ width: 64, height: 64 }}>
          <rect x="8" y="8" width="48" height="48" rx="8" fill={C.greenLight}/>
          <rect x="20" y="22" width="24" height="20" rx="4" fill="white" stroke={C.green} strokeWidth="1.5"/>
          <path d="M26 36c2-4 4-4 6 0s4 4 6 0" stroke={C.green} strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M28 30h8" stroke={C.green} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        </svg>
      ),
    },
    {
      num: "04", title: "We watch it for you",
      desc: "Smart Agreements monitors every obligation, payment, and renewal date automatically. Get notified before critical events—not after.",
      detail: "Customisable alert windows: 90 / 30 / 7 / 1 day before any deadline.",
      icon: (
        <svg viewBox="0 0 64 64" fill="none" style={{ width: 64, height: 64 }}>
          <rect x="8" y="8" width="48" height="48" rx="8" fill={C.blueSoft}/>
          <path d="M32 18a12 12 0 010 24" stroke={C.blue} strokeWidth="1.5" fill="none"/>
          <path d="M32 18a12 12 0 110 24" stroke={C.blue} strokeWidth="1.5" fill="none" opacity="0.3"/>
          <circle cx="32" cy="30" r="3" fill={C.blue}/>
          <path d="M32 26v4l3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M28 43h8" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M30 43v2h4v-2" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <section style={{ padding: "96px 32px", background: C.white }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: C.blue, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 12 }}>How it works</p>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 42, fontWeight: 700, color: C.navy, lineHeight: 1.2 }}>From upload to insight<br />in under 60 seconds</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, position: "relative" }}>
          <div style={{ position: "absolute", top: 54, left: "12.5%", right: "12.5%", height: 2, background: `linear-gradient(90deg, ${C.blue}, ${C.blue})`, opacity: 0.15, pointerEvents: "none" }}/>
          {steps.map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
                {s.icon}
                <div style={{ position: "absolute", top: -8, right: -8, width: 22, height: 22, borderRadius: "50%", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 9, fontWeight: 800, color: "white", fontFamily: "DM Sans, sans-serif" }}>{s.num}</span>
                </div>
              </div>
              <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: 17, fontWeight: 700, color: C.navy, marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.7, fontFamily: "DM Sans, sans-serif", marginBottom: 10 }}>{s.desc}</p>
              <p style={{ fontSize: 11, color: C.textSoft, lineHeight: 1.6, fontFamily: "DM Sans, sans-serif", fontStyle: "italic" }}>{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComparisonSection() {
  const cols = ["Smart Agreements", "DocuSign", "PandaDoc", "Spreadsheet"];
  const colColors = [C.blue, C.textSoft, C.textSoft, C.textSoft];
  const colBg = [C.blueLight, "transparent", "transparent", "transparent"];

  function Cell({ val }) {
    if (val === true) return <span style={{ color: C.green, fontSize: 18 }}>✓</span>;
    if (val === false) return <span style={{ color: "#D1D5DB", fontSize: 18 }}>—</span>;
    return <span style={{ fontSize: 11, background: C.amberLight, color: C.amber, padding: "2px 8px", borderRadius: 100, fontWeight: 600, fontFamily: "DM Sans, sans-serif" }}>Partial</span>;
  }

  const [barRef, barVis] = useInView();

  return (
    <section style={{ padding: "96px 32px", background: C.surface }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ color: C.blue, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 12 }}>Why switch</p>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 42, fontWeight: 700, color: C.navy, lineHeight: 1.2 }}>We're not just another<br />e-signature tool</h2>
        </div>

        {/* bar chart comparison */}
        <div style={{ background: C.white, borderRadius: 16, border: `1px solid ${C.border}`, padding: "32px", marginBottom: 40 }} ref={barRef}>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.navy, marginBottom: 4, fontFamily: "DM Sans, sans-serif" }}>Contract Intelligence Score</div>
          <div style={{ fontSize: 12, color: C.textSoft, marginBottom: 24, fontFamily: "DM Sans, sans-serif" }}>Composite score across: AI analysis, risk detection, automation, post-signature intelligence</div>
          {compData.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
              <div style={{ width: 148, fontSize: 12, fontWeight: i === 0 ? 700 : 400, color: i === 0 ? C.blue : C.textMid, fontFamily: "DM Sans, sans-serif", textAlign: "right" }}>{d.name}</div>
              <div style={{ flex: 1, height: 28, background: C.surface, borderRadius: 6, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 6,
                  background: i === 0 ? `linear-gradient(90deg, ${C.blue}, #3B82F6)` : C.border,
                  width: barVis ? `${d.score}%` : "0%",
                  transition: `width 1s ease ${i * 0.15}s`,
                  display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 10
                }}>
                  {d.score > 30 && <span style={{ fontSize: 11, fontWeight: 700, color: i === 0 ? "white" : C.textMid, fontFamily: "DM Sans, sans-serif" }}>{d.score}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* feature table */}
        <div style={{ background: C.white, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", borderBottom: `2px solid ${C.border}` }}>
            <div style={{ padding: "16px 20px" }}/>
            {cols.map((c, i) => (
              <div key={c} style={{ padding: "16px 12px", textAlign: "center", background: colBg[i], borderLeft: i === 0 ? `2px solid ${C.blue}` : "none" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: colColors[i], fontFamily: "DM Sans, sans-serif" }}>{c}</div>
                {i === 0 && <div style={{ fontSize: 10, color: C.blue, fontFamily: "DM Sans, sans-serif", marginTop: 2 }}>● Recommended</div>}
              </div>
            ))}
          </div>
          {compRows.map((row, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", borderBottom: i < compRows.length - 1 ? `1px solid ${C.border}` : "none", background: i % 2 === 1 ? C.surface : C.white }}>
              <div style={{ padding: "14px 20px", fontSize: 13, color: C.textMid, fontFamily: "DM Sans, sans-serif" }}>{row.feature}</div>
              {[row.sa, row.ds, row.pd, row.manual].map((v, j) => (
                <div key={j} style={{ padding: "14px 12px", textAlign: "center", background: j === 0 ? "rgba(27,79,216,0.04)" : "transparent", borderLeft: j === 0 ? `2px solid ${C.blue}` : "none" }}>
                  <Cell val={v}/>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  return (
    <section style={{ padding: "96px 32px", background: C.white }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ color: C.blue, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 12 }}>Real impact</p>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 42, fontWeight: 700, color: C.navy, lineHeight: 1.2 }}>People like you, saved<br />by smarter contracts</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {useCases.map((u, i) => (
            <div key={i} style={{ borderRadius: 18, border: `1px solid ${C.border}`, padding: "32px", background: C.surface, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 46, height: 46, borderRadius: "50%", background: u.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "white", fontFamily: "DM Sans, sans-serif" }}>{u.avatar}</span>
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.navy, fontFamily: "DM Sans, sans-serif" }}>{u.role}</div>
                  <div style={{ display: "inline-block", fontSize: 10, background: C.blueLight, color: C.blue, padding: "2px 8px", borderRadius: 100, fontWeight: 600, fontFamily: "DM Sans, sans-serif", marginTop: 3 }}>{u.tag}</div>
                </div>
              </div>
              <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.75, fontFamily: "DM Sans, sans-serif", fontStyle: "italic", borderLeft: `3px solid ${u.color}`, paddingLeft: 16, margin: 0 }}>
                "{u.story}"
              </p>
              <div style={{ display: "flex", gap: 4 }}>
                {[...Array(5)].map((_, i) => <span key={i} style={{ color: C.gold, fontSize: 14 }}>★</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  const pillars = [
    { icon: <ShieldIcon/>, title: "Bank-grade encryption", desc: "AES-256 encryption at rest and in transit. Your contracts are as secure as your bank account." },
    { icon: (
      <svg viewBox="0 0 48 48" fill="none" style={{ width: 48, height: 48 }}>
        <rect x="6" y="6" width="36" height="36" rx="8" fill={C.blueLight} stroke={C.blue} strokeWidth="1.5"/>
        <path d="M14 18h20M14 24h16M14 30h12" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ), title: "Full audit trail", desc: "Every view, edit, and signature is logged with timestamp and identity — court-admissible." },
    { icon: (
      <svg viewBox="0 0 48 48" fill="none" style={{ width: 48, height: 48 }}>
        <circle cx="24" cy="24" r="18" fill={C.greenLight} stroke={C.green} strokeWidth="1.5"/>
        <path d="M16 24l5 5 11-11" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ), title: "Legally binding", desc: "Compliant with eSign Act, eIDAS, and UETA. Our signatures hold up in every jurisdiction." },
    { icon: (
      <svg viewBox="0 0 48 48" fill="none" style={{ width: 48, height: 48 }}>
        <rect x="6" y="6" width="36" height="36" rx="8" fill={C.goldLight} stroke={C.gold} strokeWidth="1.5"/>
        <circle cx="24" cy="22" r="7" stroke={C.gold} strokeWidth="1.5"/>
        <path d="M12 38c0-5.52 5.37-10 12-10s12 4.48 12 10" stroke={C.gold} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ), title: "Human oversight", desc: "For enterprise and sensitive agreements, our legal team reviews and validates AI insights." },
  ];
  return (
    <section style={{ padding: "96px 32px", background: `linear-gradient(135deg, ${C.navy} 0%, #142850 100%)` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ color: C.gold, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "DM Sans, sans-serif", marginBottom: 12 }}>Trust at our core</p>
          <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 42, fontWeight: 700, color: "white", lineHeight: 1.2 }}>We built Smart Agreements<br />on one principle: truth</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", maxWidth: 540, margin: "16px auto 0", fontFamily: "DM Sans, sans-serif", lineHeight: 1.7 }}>
            Our job is to find what's hidden, flag what's false, and give you the full picture—every time.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, marginBottom: 48 }}>
          {pillars.map((p, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: "28px 24px", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}>
              <div style={{ marginBottom: 16 }}>{p.icon}</div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 10, fontFamily: "DM Sans, sans-serif" }}>{p.title}</h3>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.65, fontFamily: "DM Sans, sans-serif", margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
          {["SOC 2 Type II", "GDPR Compliant", "ISO 27001", "eIDAS", "UETA / eSign"].map(badge => (
            <div key={badge} style={{ padding: "8px 18px", background: "rgba(255,255,255,0.08)", borderRadius: 100, border: "1px solid rgba(255,255,255,0.15)", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.75)", fontFamily: "DM Sans, sans-serif" }}>
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  const [email, setEmail] = useState("");
  return (
    <section style={{ padding: "96px 32px", background: C.white }}>
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, background: C.blueLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M5 22V8l7-3 7 3v14l-7 3-7-3z" stroke={C.blue} strokeWidth="1.8"/>
            <path d="M9 13h10M9 17h7" stroke={C.blue} strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>
        <h2 style={{ fontFamily: "Playfair Display, serif", fontSize: 44, fontWeight: 800, color: C.navy, lineHeight: 1.15, marginBottom: 18 }}>
          Stop losing money<br />to contracts you can't see
        </h2>
        <p style={{ fontSize: 17, color: C.textMid, lineHeight: 1.7, marginBottom: 36, fontFamily: "DM Sans, sans-serif" }}>
          Join the waitlist. First 100 users get lifetime access at 60% off—and our team will personally onboard you.
        </p>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, maxWidth: 480, margin: "0 auto 16px" }}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com"
            style={{ flex: 1, padding: "14px 18px", borderRadius: 10, border: `1.5px solid ${C.border}`, fontSize: 14, fontFamily: "DM Sans, sans-serif", outline: "none", color: C.navy }}/>
          <button style={{ padding: "14px 24px", background: C.navy, color: "white", borderRadius: 10, fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "DM Sans, sans-serif", whiteSpace: "nowrap" }}>
            Get Early Access
          </button>
        </div>
        <p style={{ fontSize: 12, color: C.textSoft, fontFamily: "DM Sans, sans-serif", marginTop: 12 }}>No credit card · Free for first 3 contracts · Cancel anytime</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 32 }}>
          {["120+ founders on waitlist", "Launching Q3 2026", "Indian & global contracts"].map(t => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.green }}/>
              <span style={{ fontSize: 12, color: C.textSoft, fontFamily: "DM Sans, sans-serif" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: C.navy, padding: "48px 32px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 13V4l5-2 5 2v9l-5 2-5-2z" stroke="white" strokeWidth="1.2"/>
                  <path d="M5 8h6M5 10.5h4" stroke={C.gold} strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <span style={{ fontFamily: "Playfair Display, serif", fontSize: 18, fontWeight: 700, color: "white" }}>Smart Agreements</span>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, fontFamily: "DM Sans, sans-serif", maxWidth: 280 }}>
              The intelligent contract platform for everyone—create, sign, and manage every agreement with AI-powered clarity.
            </p>
          </div>
          {[
            { title: "Product", links: ["Features", "Dashboard", "Integrations", "Security"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Legal", links: ["Privacy", "Terms", "Cookie Policy", "GDPR"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "DM Sans, sans-serif", marginBottom: 16 }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", textDecoration: "none", fontFamily: "DM Sans, sans-serif" }}>{l}</a>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "DM Sans, sans-serif" }}>© 2026 Smart Agreements. Built with intelligence. Trusted with truth.</span>
          <div style={{ display: "flex", gap: 16 }}>
            {["Twitter", "LinkedIn", "GitHub"].map(s => (
              <a key={s} href="#" style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", textDecoration: "none", fontFamily: "DM Sans, sans-serif" }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── main app ──────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ fontFamily: "DM Sans, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #f0f4fa; }
        ::-webkit-scrollbar-thumb { background: #1B4FD8; border-radius: 3px; }
      `}</style>
      <Navbar scrolled={scrolled}/>
      <HeroSection/>
      <ProblemSection/>
      <DashboardSection/>
      <HowItWorksSection/>
      <ComparisonSection/>
      <UseCasesSection/>
      <TrustSection/>
      <CtaSection/>
      <Footer/>
    </div>
  );
}