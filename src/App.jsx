import { useState } from "react";

const sections = [
  {
    id: "assets", icon: "🖼️", title: "Assets & Images",
    items: [
      { id: "a1", text: "All images served as WebP or AVIF (not raw PNG/JPG)", severity: "high", source: "audit" },
      { id: "a2", text: "No duplicate versions of the same image deployed", severity: "high", source: "audit" },
      { id: "a3", text: "No 0-byte or broken image files in production", severity: "high", source: "audit" },
      { id: "a4", text: "Images below the fold are lazy-loaded (loading='lazy')", severity: "high", source: "theory" },
      { id: "a5", text: "Hero / LCP image preloaded with <link rel='preload'>", severity: "high", source: "theory" },
      { id: "a6", text: "Images have explicit width + height to prevent layout shift (CLS)", severity: "medium", source: "theory" },
      { id: "a7", text: "All images have meaningful alt text", severity: "medium", source: "audit" },
      { id: "a8", text: "SVGs used for icons/logos instead of raster where possible", severity: "low", source: "theory" },
      { id: "a9", text: "Favicon is one correctly-sized file, not a 512x512 PNG", severity: "low", source: "audit" },
    ],
  },
  {
    id: "js", icon: "⚙️", title: "JavaScript",
    items: [
      { id: "j1", text: "No test files (.test.js, .spec.js) shipped to visitors", severity: "high", source: "audit" },
      { id: "j2", text: "No unused controllers / components loaded on a given page", severity: "high", source: "audit" },
      { id: "j3", text: "No dev scaffolding files (e.g. hello_controller.js) in bundle", severity: "high", source: "audit" },
      { id: "j4", text: "All <script> tags use defer or async — nothing blocking render", severity: "high", source: "theory" },
      { id: "j5", text: "Code splitting in place — not loading the full app on every page", severity: "high", source: "theory" },
      { id: "j6", text: "Heavy libraries (editors, charts) lazy-loaded only where needed", severity: "medium", source: "audit" },
      { id: "j7", text: "Third-party scripts (analytics, chat, etc.) load with async/defer", severity: "medium", source: "theory" },
      { id: "j8", text: "No massive polyfills shipped to modern browsers", severity: "medium", source: "theory" },
      { id: "j9", text: "No leftover console.log() or debug code in production", severity: "low", source: "audit" },
    ],
  },
  {
    id: "css", icon: "🎨", title: "CSS & Fonts",
    items: [
      { id: "c1", text: "No empty or near-empty CSS files being served", severity: "low", source: "audit" },
      { id: "c2", text: "Unused CSS purged (Tailwind purge, PurgeCSS, etc.)", severity: "medium", source: "theory" },
      { id: "c3", text: "Critical CSS inlined in <head> for above-the-fold content", severity: "medium", source: "theory" },
      { id: "c4", text: "Fonts use font-display: swap to prevent invisible text flash", severity: "high", source: "theory" },
      { id: "c5", text: "Only the font weights / styles actually used are loaded", severity: "medium", source: "theory" },
      { id: "c6", text: "Font files are WOFF2 format (not TTF / OTF)", severity: "medium", source: "theory" },
      { id: "c7", text: "preconnect to font CDNs added in <head>", severity: "low", source: "theory" },
    ],
  },
  {
    id: "html", icon: "📄", title: "HTML & DOM",
    items: [
      { id: "h1", text: "No duplicate <title> tags in <head>", severity: "medium", source: "audit" },
      { id: "h2", text: "Page content not rendered twice (mobile + desktop hidden divs)", severity: "high", source: "audit" },
      { id: "h3", text: "Proper meta tags: viewport, description, og:image, og:title", severity: "medium", source: "theory" },
      { id: "h4", text: "One H1 per page; heading hierarchy is logical (H1→H2→H3)", severity: "medium", source: "theory" },
      { id: "h5", text: "<html> tag has lang attribute set (e.g. lang='en')", severity: "low", source: "theory" },
      { id: "h6", text: "Canonical tag present to prevent duplicate content issues", severity: "medium", source: "theory" },
    ],
  },
  {
    id: "network", icon: "📡", title: "Network & Core Web Vitals",
    items: [
      { id: "n1", text: "Total page requests < 30 on a simple page", severity: "high", source: "audit" },
      { id: "n2", text: "Total transfer size < 1MB on a blog / landing page", severity: "high", source: "audit" },
      { id: "n3", text: "Gzip or Brotli compression enabled on server", severity: "high", source: "theory" },
      { id: "n4", text: "Static assets served with long cache headers (max-age)", severity: "high", source: "theory" },
      { id: "n5", text: "Assets served from a CDN, not direct from origin", severity: "medium", source: "theory" },
      { id: "n6", text: "LCP (Largest Contentful Paint) < 2.5s", severity: "high", source: "theory" },
      { id: "n7", text: "CLS (Cumulative Layout Shift) < 0.1 (no jumping content)", severity: "high", source: "theory" },
      { id: "n8", text: "INP (Interaction to Next Paint) < 200ms", severity: "medium", source: "theory" },
      { id: "n9", text: "Lighthouse performance score > 80 on mobile", severity: "medium", source: "theory" },
    ],
  },
  {
    id: "security", icon: "🛡️", title: "Security",
    items: [
      { id: "s1", text: "HTTPS enforced — no mixed content warnings", severity: "high", source: "theory" },
      { id: "s2", text: "Content-Security-Policy header set", severity: "high", source: "theory" },
      { id: "s3", text: "X-Frame-Options or frame-ancestors CSP (clickjacking protection)", severity: "medium", source: "theory" },
      { id: "s4", text: "X-Content-Type-Options: nosniff header set", severity: "medium", source: "theory" },
      { id: "s5", text: "No API keys or .env secrets exposed in client-side code", severity: "high", source: "theory" },
      { id: "s6", text: "No sensitive endpoints accessible without authentication", severity: "high", source: "theory" },
      { id: "s7", text: "npm/pip dependencies up to date, no known CVEs", severity: "high", source: "theory" },
      { id: "s8", text: "Rate limiting on login and form submission endpoints", severity: "medium", source: "theory" },
    ],
  },
  {
    id: "privacy", icon: "🔒", title: "Privacy & Ethics",
    items: [
      { id: "p1", text: "Analytics NOT proxied specifically to bypass ad blockers", severity: "high", source: "audit" },
      { id: "p2", text: "All third-party scripts disclosed and justified", severity: "medium", source: "audit" },
      { id: "p3", text: "No tracking users would object to if they knew about it", severity: "high", source: "audit" },
      { id: "p4", text: "Cookie consent in place if using non-essential cookies (GDPR)", severity: "high", source: "theory" },
      { id: "p5", text: "Privacy policy exists and is accurate", severity: "medium", source: "theory" },
    ],
  },
  {
    id: "a11y", icon: "♿", title: "Accessibility",
    items: [
      { id: "ac1", text: "Color contrast ratio ≥ 4.5:1 for body text (WCAG AA)", severity: "high", source: "theory" },
      { id: "ac2", text: "All interactive elements reachable and usable via keyboard", severity: "high", source: "theory" },
      { id: "ac3", text: "Focus styles are visible — not removed with outline: none", severity: "high", source: "theory" },
      { id: "ac4", text: "Form inputs have associated <label> elements", severity: "medium", source: "theory" },
      { id: "ac5", text: "Buttons have descriptive text or aria-label (not icon-only)", severity: "medium", source: "theory" },
      { id: "ac6", text: "Axe DevTools or Lighthouse accessibility audit run", severity: "medium", source: "theory" },
    ],
  },
  {
    id: "seo", icon: "🔍", title: "SEO Basics",
    items: [
      { id: "se1", text: "robots.txt exists and is NOT accidentally blocking everything", severity: "high", source: "theory" },
      { id: "se2", text: "sitemap.xml exists and submitted to Google Search Console", severity: "medium", source: "theory" },
      { id: "se3", text: "All pages have unique, descriptive <title> and meta description", severity: "medium", source: "theory" },
      { id: "se4", text: "No broken internal links (404s)", severity: "medium", source: "theory" },
      { id: "se5", text: "Internal links use descriptive anchor text (not 'click here')", severity: "low", source: "theory" },
    ],
  },
  {
    id: "deploy", icon: "🚀", title: "Deployment Hygiene",
    items: [
      { id: "d1", text: ".gitignore covers test files, node_modules, .env, build artifacts", severity: "high", source: "audit" },
      { id: "d2", text: "Environment variables set on server — not hardcoded in source", severity: "high", source: "theory" },
      { id: "d3", text: "CI/CD pipeline runs build + lint before every deploy", severity: "medium", source: "audit" },
      { id: "d4", text: "Error monitoring set up (Sentry etc.) — you'll know when things break", severity: "medium", source: "theory" },
      { id: "d5", text: "Checked Network tab in DevTools on actual production URL", severity: "high", source: "audit" },
      { id: "d6", text: "Tested on a real mobile device, not just browser resize", severity: "medium", source: "theory" },
      { id: "d7", text: "Custom 404 and 500 error pages exist", severity: "low", source: "theory" },
    ],
  },
];

const SEV = {
  high:   { border: "#ff4d4d", text: "#ff4d4d", label: "HIGH" },
  medium: { border: "#ffaa00", text: "#ffaa00", label: "MED" },
  low:    { border: "#44ff88", text: "#44ff88", label: "LOW" },
};

export default function App() {
  const allItems = sections.flatMap(s => s.items);
  const [checked, setChecked]   = useState({});
  const [sevF, setSevF]         = useState("all");
  const [srcF, setSrcF]         = useState("all");
  const [collapsed, setCollapsed] = useState({});

  const toggle   = id => setChecked(p => ({ ...p, [id]: !p[id] }));
  const toggleSec = id => setCollapsed(p => ({ ...p, [id]: !p[id] }));

  const total   = allItems.length;
  const done    = Object.values(checked).filter(Boolean).length;
  const highs   = allItems.filter(i => i.severity === "high");
  const hDone   = highs.filter(i => checked[i.id]).length;
  const pct     = Math.round((done / total) * 100);
  const scoreC  = pct >= 80 ? "#44ff88" : pct >= 50 ? "#ffaa00" : "#ff4d4d";
  const scoreL  = pct === 100 ? "Ship it 🚀" : pct >= 80 ? "Almost there." : pct >= 50 ? "Needs work." : "Not ready.";

  const visible = sections.map(s => ({
    ...s,
    items: s.items.filter(i => {
      const sv = sevF === "all" || i.severity === sevF || (sevF === "todo" && !checked[i.id]);
      const sc = srcF === "all" || i.source === srcF;
      return sv && sc;
    }),
  })).filter(s => s.items.length > 0);

  const Btn = ({ val, cur, set, lbl }) => (
    <button onClick={() => set(val)} style={{
      padding: "0.28rem 0.7rem", borderRadius: 4, cursor: "pointer",
      fontFamily: "inherit", fontSize: "0.65rem", letterSpacing: "0.1em",
      textTransform: "uppercase", transition: "all 0.12s",
      border: cur === val ? "1px solid #ddd" : "1px solid #252525",
      background: cur === val ? "#ddd" : "transparent",
      color: cur === val ? "#0a0a0a" : "#4a4a4a",
    }}>{lbl}</button>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#e0e0d8", fontFamily: "'Courier New', monospace", padding: "2rem 1rem" }}>
      <div style={{ maxWidth: 740, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.25em", color: "#383838", marginBottom: "0.6rem" }}>
            VIBE CODE AUDIT — v2.0 — {total} CHECKS
          </div>
          <h1 style={{ fontSize: "clamp(1.5rem,5vw,2.3rem)", fontWeight: 700, margin: 0, lineHeight: 1.1 }}>
            Before You Ship,<br/><span style={{ color: "#ff4d4d" }}>Check Your Slop.</span>
          </h1>
          <p style={{ color: "#555", fontSize: "0.8rem", marginTop: "0.75rem", lineHeight: 1.75, maxWidth: 540 }}>
            Built from @Gregorein's garryslist.org audit + general web performance, security, accessibility &amp; SEO theory.
            Open DevTools → Network tab on your live URL before starting.
          </p>
        </div>

        {/* Score bar */}
        <div style={{ background: "#0e0e0e", border: "1px solid #1c1c1c", borderRadius: 8, padding: "1.2rem 1.4rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
          <div style={{ textAlign: "center", minWidth: 75 }}>
            <div style={{ fontSize: "2.6rem", fontWeight: 700, color: scoreC, lineHeight: 1 }}>{pct}%</div>
            <div style={{ fontSize: "0.62rem", color: "#444", marginTop: 4 }}>{scoreL}</div>
          </div>
          <div style={{ flex: 1, minWidth: 180 }}>
            <div style={{ height: 4, background: "#1a1a1a", borderRadius: 2, overflow: "hidden", marginBottom: 9 }}>
              <div style={{ height: "100%", width: `${pct}%`, background: scoreC, borderRadius: 2, transition: "width 0.4s ease" }} />
            </div>
            <div style={{ fontSize: "0.7rem", color: "#444", display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <span>{done} / {total} passed</span>
              <span style={{ color: hDone === highs.length ? "#44ff8888" : "#ff4d4d88" }}>|</span>
              <span style={{ color: hDone === highs.length ? "#44ff88" : "#ff4d4d" }}>{hDone}/{highs.length} critical</span>
            </div>
          </div>
          <button onClick={() => setChecked({})} style={{ background: "none", border: "1px solid #1e1e1e", color: "#3a3a3a", padding: "0.38rem 0.85rem", borderRadius: 4, cursor: "pointer", fontSize: "0.68rem", letterSpacing: "0.1em", fontFamily: "inherit" }}>RESET</button>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.45rem", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: "0.6rem", color: "#333", letterSpacing: "0.1em", minWidth: 58 }}>SEVERITY</span>
          {[["all","ALL"],["high","HIGH"],["medium","MED"],["low","LOW"],["todo","TODO"]].map(([v,l]) =>
            <Btn key={v} val={v} cur={sevF} set={setSevF} lbl={l}/>)}
        </div>
        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1.75rem", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: "0.6rem", color: "#333", letterSpacing: "0.1em", minWidth: 58 }}>SOURCE</span>
          {[["all","ALL"],["audit","FROM AUDIT"],["theory","BEST PRACTICE"]].map(([v,l]) =>
            <Btn key={v} val={v} cur={srcF} set={setSrcF} lbl={l}/>)}
        </div>

        {/* Sections */}
        {visible.map(sec => {
          const secDone = sec.items.filter(i => checked[i.id]).length;
          const isOpen  = !collapsed[sec.id];
          return (
            <div key={sec.id} style={{ marginBottom: "1.4rem" }}>
              <div onClick={() => toggleSec(sec.id)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", paddingBottom: "0.45rem", borderBottom: "1px solid #161616", marginBottom: isOpen ? "0.55rem" : 0 }}>
                <span style={{ fontSize: "0.68rem", letterSpacing: "0.15em", color: "#555", textTransform: "uppercase" }}>
                  {sec.icon} &nbsp;{sec.title}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <span style={{ fontSize: "0.62rem", color: secDone === sec.items.length ? "#44ff88" : "#333" }}>
                    {secDone}/{sec.items.length}
                  </span>
                  <span style={{ color: "#2a2a2a", fontSize: "0.7rem" }}>{isOpen ? "▲" : "▼"}</span>
                </div>
              </div>
              {isOpen && (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  {sec.items.map(item => {
                    const s = SEV[item.severity];
                    const d = !!checked[item.id];
                    return (
                      <div key={item.id} onClick={() => toggle(item.id)} style={{ display: "flex", alignItems: "flex-start", gap: "0.7rem", padding: "0.6rem 0.85rem", background: d ? "#0b180b" : "#0e0e0e", border: `1px solid ${d ? "#183018" : "#181818"}`, borderRadius: 5, cursor: "pointer", opacity: d ? 0.55 : 1, transition: "opacity 0.15s" }}>
                        <div style={{ width: 15, height: 15, borderRadius: 3, flexShrink: 0, marginTop: 2, border: `2px solid ${d ? "#44ff88" : "#282828"}`, background: d ? "#44ff88" : "none", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {d && <span style={{ fontSize: 9, color: "#080808", fontWeight: 900 }}>✓</span>}
                        </div>
                        <div style={{ flex: 1, fontSize: "0.82rem", lineHeight: 1.55, textDecoration: d ? "line-through" : "none", color: d ? "#3a3a3a" : "#b8b8b0" }}>
                          {item.text}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                          <div style={{ fontSize: "0.56rem", letterSpacing: "0.08em", padding: "0.15rem 0.38rem", borderRadius: 3, border: `1px solid ${s.border}`, color: s.text }}>{s.label}</div>
                          {item.source === "audit" && <div style={{ fontSize: "0.5rem", color: "#2a2a2a", letterSpacing: "0.05em" }}>AUDIT</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Footer */}
        <div style={{ borderTop: "1px solid #141414", paddingTop: "1.5rem", marginTop: "2rem", fontSize: "0.68rem", color: "#2e2e2e", lineHeight: 2 }}>
          <div style={{ color: "#3a3a3a", letterSpacing: "0.1em", marginBottom: "0.25rem" }}>📌 QUICK GUIDE</div>
          HIGH → fix before shipping &nbsp;·&nbsp; MED → fix this week &nbsp;·&nbsp; LOW → fix when you can<br/>
          AUDIT tag = directly from @Gregorein's garryslist.org teardown<br/>
          Tools: DevTools Network tab · Lighthouse · PageSpeed Insights · axe DevTools · securityheaders.com
          <div style={{ marginTop: "1rem", color: "#242424", fontStyle: "italic" }}>
            "AI amplifies whatever process you feed it — including no process at all." — @Gregorein
          </div>
        </div>

      </div>
    </div>
  );
}
