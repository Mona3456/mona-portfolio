import { useState, useEffect, useRef } from "react";
import emailjs from '@emailjs/browser';

/* ═══════════════════════════════════════════════════
   COLOR SYSTEM  —  Dark Blue + Electric Accent
═══════════════════════════════════════════════════ */
const C = {
  bg:           "#0A0F1E",   // deep navy background
  bgCard:       "#0F172A",   // card surface
  bgGlass:      "rgba(15,23,42,0.75)",
  surface:      "#1E293B",   // elevated surface
  border:       "rgba(100,180,255,0.12)",
  borderHover:  "rgba(56,189,248,0.45)",
  primary:      "#38BDF8",   // electric sky blue
  primaryGlow:  "rgba(56,189,248,0.25)",
  primaryDeep:  "#0EA5E9",
  accent:       "#818CF8",   // indigo accent
  accentGlow:   "rgba(129,140,248,0.22)",
  neon:         "#22D3EE",   // cyan neon
  text:         "#F1F5F9",
  textMid:      "#94A3B8",
  textDim:      "#475569",
  gradient:     "linear-gradient(135deg, #38BDF8, #818CF8)",
  gradientBtn:  "linear-gradient(135deg, #0EA5E9, #6366F1)",
};

/* ═══════════════════════════════════════════════════   DATA   ═══ */
const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Contact"];

const SKILL_CATEGORIES = [
  {
    label: "Frontend",
    icon: "⚡",
    skills: [
      { name: "React.js",       pct: 80, icon: "⚛️" },
      { name: "JavaScript",     pct: 82, icon: "🟨" },
      { name: "HTML5",          pct: 93, icon: "🌐" },
      { name: "CSS3 / SCSS",    pct: 88, icon: "🎨" },
      { name: "Tailwind CSS",   pct: 85, icon: "🌊" },
      { name: "TypeScript",     pct: 65, icon: "🔷" },
    ],
  },
  {
    label: "Tools",
    icon: "🛠️",
    skills: [
      { name: "Git & GitHub",   pct: 80, icon: "🐙" },
      { name: "Vite / Webpack", pct: 68, icon: "⚙️" },
      { name: "Figma",          pct: 72, icon: "🖌️" },
      { name: "VS Code",        pct: 90, icon: "💻" },
      { name: "REST APIs",      pct: 75, icon: "📡" },
      { name: "npm / yarn",     pct: 82, icon: "📦" },
    ],
  },
  {
    label: "Styling",
    icon: "🎨",
    skills: [
      { name: "Responsive Design", pct: 90, icon: "📱" },
      { name: "Animations/CSS",    pct: 78, icon: "✨" },
      { name: "UI / UX",           pct: 74, icon: "🎯" },
      { name: "Design Systems",    pct: 68, icon: "🧩" },
      { name: "Accessibility",     pct: 72, icon: "♿" },
      { name: "Dark Mode UI",      pct: 85, icon: "🌙" },
    ],
  },
];

const PROJECTS = [];

/* ═══════════════════════════════════════════════════
   UTILITY HOOKS & HELPERS
═══════════════════════════════════════════════════ */
function useFadeIn(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, vis];
}

const css = (base, extra = "") =>
  [base, extra].filter(Boolean).join(" ");

/* ═══════════════════════════════════════════════════
   KEYFRAMES  (injected once)
═══════════════════════════════════════════════════ */
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: ${C.bg}; color: ${C.text}; font-family: 'DM Sans', sans-serif; }

      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-track { background: ${C.bgCard}; }
      ::-webkit-scrollbar-thumb { background: ${C.primary}44; border-radius: 4px; }

      @keyframes float {
        0%,100% { transform: translateY(0px) rotate(0deg); }
        33%      { transform: translateY(-18px) rotate(1deg); }
        66%      { transform: translateY(-9px) rotate(-1deg); }
      }
      @keyframes pulse-glow {
        0%,100% { box-shadow: 0 0 20px ${C.primaryGlow}; }
        50%      { box-shadow: 0 0 50px ${C.primaryGlow}, 0 0 80px ${C.accentGlow}; }
      }
      @keyframes scan {
        0%   { transform: translateY(-100%); }
        100% { transform: translateY(100vh); }
      }
      @keyframes spin-slow { to { transform: rotate(360deg); } }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes slide-up {
        from { opacity:0; transform:translateY(30px); }
        to   { opacity:1; transform:translateY(0); }
      }
      @keyframes shimmer {
        0%   { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      .float         { animation: float 5s ease-in-out infinite; }
      .pulse-glow    { animation: pulse-glow 3s ease-in-out infinite; }
      .spin-slow     { animation: spin-slow 12s linear infinite; }
      .blink-cursor  { animation: blink 1s step-end infinite; }
      .slide-up      { animation: slide-up 0.7s ease forwards; }
      .shimmer-text  {
        background: linear-gradient(90deg, ${C.primary}, ${C.accent}, ${C.neon}, ${C.primary});
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: shimmer 3s linear infinite;
      }
      .glass {
        background: ${C.bgGlass};
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
      }
      .card-hover {
        transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
      }
      .card-hover:hover {
        transform: translateY(-6px);
        box-shadow: 0 20px 60px rgba(56,189,248,0.15);
        border-color: ${C.borderHover} !important;
      }
      .skill-bar-fill {
        transition: width 1.2s cubic-bezier(0.4,0,0.2,1);
      }
      input, textarea {
        background: ${C.surface};
        border: 1.5px solid ${C.border};
        border-radius: 12px;
        color: ${C.text};
        font-family: 'DM Sans', sans-serif;
        font-size: 14px;
        padding: 13px 16px;
        width: 100%;
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s;
      }
      input:focus, textarea:focus {
        border-color: ${C.primary};
        box-shadow: 0 0 0 3px ${C.primaryGlow};
      }
      input::placeholder, textarea::placeholder { color: ${C.textDim}; }
    `}</style>
  );
}

/* ═══════════════════════════════════════════════════
   SECTION HEADER
═══════════════════════════════════════════════════ */
function SectionHeader({ eyebrow, title, gradient, subtitle }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
      <span style={{
        display: "inline-block",
        padding: "5px 16px",
        borderRadius: "999px",
        border: `1px solid ${C.borderHover}`,
        background: C.primaryGlow,
        color: C.primary,
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        marginBottom: "14px",
      }}>
        {eyebrow}
      </span>
      <h2 style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: "clamp(2rem, 5vw, 3.2rem)",
        fontWeight: 800,
        lineHeight: 1.15,
        marginBottom: "12px",
      }}>
        {gradient
          ? <span className="shimmer-text">{title}</span>
          : <span style={{ color: C.text }}>{title}</span>
        }
      </h2>
      {subtitle && (
        <p style={{ color: C.textMid, maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
          {subtitle}
        </p>
      )}
      <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginTop: "18px" }}>
        <div style={{ height: "3px", width: "40px", borderRadius: "2px", background: C.gradient }} />
        <div style={{ height: "3px", width: "10px", borderRadius: "2px", background: C.accent }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   1. NAVBAR
═══════════════════════════════════════════════════ */
function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id); setOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? C.bgGlass : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "1px solid transparent",
      boxShadow: scrolled ? `0 4px 30px rgba(0,0,0,0.4)` : "none",
      transition: "all 0.35s ease",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", height: "68px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "22px", cursor: "pointer", letterSpacing: "-0.5px" }}
          onClick={() => go("Home")}>
          <span className="shimmer-text">Mona</span>
          <span style={{ color: C.primary }}>.</span>
        </span>

        {/* Desktop links */}
        <ul style={{ display: "flex", gap: "6px", listStyle: "none", alignItems: "center" }} className="nav-desktop">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <button onClick={() => go(l)} style={{
                padding: "7px 16px", borderRadius: "8px", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: "14px",
                background: active === l ? C.primaryGlow : "transparent",
                color: active === l ? C.primary : C.textMid,
                transition: "all 0.2s",
              }}>{l}</button>
            </li>
          ))}
          <li>
            <button onClick={() => go("Contact")} style={{
              marginLeft: "10px", padding: "9px 22px", borderRadius: "999px",
              border: "none", cursor: "pointer",
              background: C.gradientBtn,
              color: "#fff", fontWeight: 700, fontSize: "14px",
              boxShadow: `0 4px 20px ${C.primaryGlow}`,
              transition: "all 0.2s",
            }}>Hire Me ✦</button>
          </li>
        </ul>

        {/* Hamburger */}
        <button onClick={() => setOpen(o => !o)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "6px" }}
          className="nav-mobile-btn">
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: "block", height: "2px", width: "24px", background: C.primary, borderRadius: "2px",
                transition: "all 0.3s",
                transform: open ? (i===0?"rotate(45deg) translateY(7px)":i===2?"rotate(-45deg) translateY(-7px)":"scaleX(0)") : "none",
              }} />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: C.bgCard, borderTop: `1px solid ${C.border}`, padding: "12px 0" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => go(l)} style={{
              display: "block", width: "100%", textAlign: "left", padding: "12px 24px",
              background: "none", border: "none", cursor: "pointer",
              color: active === l ? C.primary : C.textMid,
              fontFamily: "'DM Sans',sans-serif", fontWeight: 500, fontSize: "15px",
              borderBottom: `1px solid ${C.border}`,
            }}>{l}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════
   2. HERO
═══════════════════════════════════════════════════ */
function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Frontend Developer", "React Specialist", "UI / UX Designer", "Open Source Enthusiast"];
  const [ri, setRi] = useState(0);

  useEffect(() => {
    let i = 0;
    const role = roles[ri];
    const iv = setInterval(() => {
      setTyped(role.slice(0, ++i));
      if (i >= role.length) {
        clearInterval(iv);
        setTimeout(() => { setTyped(""); setRi(r => (r + 1) % roles.length); }, 1800);
      }
    }, 65);
    return () => clearInterval(iv);
  }, [ri]);

  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      background: `radial-gradient(ellipse 80% 60% at 20% 50%, ${C.primaryGlow} 0%, transparent 60%),
                   radial-gradient(ellipse 60% 50% at 80% 30%, ${C.accentGlow} 0%, transparent 55%),
                   ${C.bg}`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Scan line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: `linear-gradient(90deg, transparent, ${C.primary}, transparent)`,
        animation: "scan 6s linear infinite", opacity: 0.4,
      }} />

      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.06,
        backgroundImage: `radial-gradient(${C.primary} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "100px 24px 60px", width: "100%",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}
        className="hero-grid">

        {/* ── LEFT ── */}
        <div className="slide-up">
          {/* Status badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "999px",
            border: `1px solid ${C.borderHover}`, background: C.primaryGlow,
            marginBottom: "24px",
          }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", animation: "pulse-glow 2s infinite" }} />
            <span style={{ color: C.primary, fontSize: "12px", fontWeight: 600, letterSpacing: "0.05em" }}>
              Available for Work
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: "clamp(2.6rem, 6vw, 4.2rem)", lineHeight: 1.1,
            marginBottom: "16px",
          }}>
            Hi, I'm{" "}
            <span className="shimmer-text">Mona Bhandari</span>
          </h1>

          <div style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", fontWeight: 500, marginBottom: "20px",
            color: C.textMid, height: "36px", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ color: C.neon, fontWeight: 600 }}>{typed}</span>
            <span className="blink-cursor" style={{ color: C.primary, fontSize: "1.2em" }}>|</span>
          </div>

          <p style={{ color: C.textMid, lineHeight: 1.8, maxWidth: "460px", marginBottom: "36px", fontSize: "15px" }}>
            I craft beautiful, performant, and accessible web experiences. From pixel-perfect UIs
            to scalable React apps — I turn ideas into polished digital products.
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                padding: "13px 30px", borderRadius: "999px", border: "none", cursor: "pointer",
                background: C.gradientBtn, color: "#fff", fontWeight: 700, fontSize: "15px",
                boxShadow: `0 6px 28px ${C.primaryGlow}`,
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = `0 12px 40px ${C.primaryGlow}`; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = `0 6px 28px ${C.primaryGlow}`; }}>
              View Projects →
            </button>
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                padding: "13px 30px", borderRadius: "999px", cursor: "pointer",
                border: `1.5px solid ${C.borderHover}`, background: "transparent",
                color: C.text, fontWeight: 600, fontSize: "15px",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = C.primary; e.target.style.color = C.primary; }}
              onMouseLeave={e => { e.target.style.borderColor = C.borderHover; e.target.style.color = C.text; }}>
              Contact Me
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "32px", marginTop: "48px", flexWrap: "wrap" }}>
            {[["15+","Projects"],["2+","Years"],["10+","Clients"]].map(([n,l]) => (
              <div key={l}>
                <p style={{ fontFamily: "'Syne',sans-serif", fontSize: "2rem", fontWeight: 800, color: C.primary }}>{n}</p>
                <p style={{ color: C.textMid, fontSize: "13px", marginTop: "2px" }}>{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT — floating blob card ── */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }} className="hero-right">
          <div style={{ position: "relative", width: "320px", height: "320px" }}>
            {/* Spinning ring */}
            <div className="spin-slow" style={{
              position: "absolute", inset: "-20px",
              border: `1.5px dashed ${C.primary}44`, borderRadius: "50%",
            }} />
            {/* Inner glow blob */}
            <div className="float pulse-glow" style={{
              width: "100%", height: "100%", borderRadius: "38% 62% 55% 45% / 48% 40% 60% 52%",
              background: `radial-gradient(135deg, ${C.primary}33 0%, ${C.accent}22 60%, ${C.bgCard} 100%)`,
              border: `1px solid ${C.borderHover}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "110px",
            }}>
              👩‍💻
            </div>

            {/* Floating badges */}
            {[
              { label: "React", icon: "⚛️", top: "10%", left: "-18%" },
              { label: "CSS3",  icon: "🎨", bottom: "18%", left: "-20%" },
              { label: "JS",    icon: "🟨", top: "8%",  right: "-18%" },
              { label: "Git",   icon: "🐙", bottom: "12%", right: "-15%" },
            ].map(({ label, icon, ...pos }) => (
              <div key={label} className="float glass" style={{
                position: "absolute", ...pos,
                padding: "8px 14px", borderRadius: "12px",
                border: `1px solid ${C.borderHover}`,
                display: "flex", alignItems: "center", gap: "6px",
                fontSize: "12px", fontWeight: 700, color: C.text,
                animationDelay: `${Math.random() * 2}s`,
                boxShadow: `0 4px 20px rgba(0,0,0,0.4)`,
              }}>
                <span>{icon}</span> {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; text-align: center; }
          .hero-right { display: none !important; }
        }
      `}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   3. ABOUT
═══════════════════════════════════════════════════ */
function About() {
  const [ref, vis] = useFadeIn();
  return (
    <section id="about" style={{ padding: "100px 24px", background: C.bgCard }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <SectionHeader eyebrow="Who I Am" title="About Me" gradient />

        <div ref={ref} style={{
          display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "56px", alignItems: "center",
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(30px)",
          transition: "all 0.7s ease",
        }} className="about-grid">

          {/* Image side */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative" }}>
              <div style={{
                width: "260px", height: "260px", borderRadius: "24px",
                background: `linear-gradient(135deg, ${C.primary}33, ${C.accent}22)`,
                border: `1px solid ${C.borderHover}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "100px",
                boxShadow: `0 20px 60px ${C.primaryGlow}`,
              }} className="pulse-glow float">
                👩‍💻
              </div>
              {/* Decoration */}
              <div style={{
                position: "absolute", top: "-12px", left: "-12px",
                width: "50px", height: "50px", borderRadius: "12px",
                background: C.gradientBtn, opacity: 0.3,
              }} />
              <div style={{
                position: "absolute", bottom: "-10px", right: "-10px",
                padding: "8px 14px", borderRadius: "12px",
                background: C.bgGlass, border: `1px solid ${C.borderHover}`,
                backdropFilter: "blur(12px)", fontSize: "12px", fontWeight: 700, color: C.primary,
              }} className="glass">
                ● Open to Work
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.7rem", fontWeight: 700,
              color: C.text, marginBottom: "16px", lineHeight: 1.3 }}>
              Turning ideas into elegant digital solutions
            </h3>
            <p style={{ color: C.textMid, lineHeight: 1.85, marginBottom: "12px", fontSize: "15px" }}>
              I'm a self-taught frontend developer from Nepal, passionate about crafting
              clean, user-centred web experiences. I started my journey 2 years ago and have
              shipped 15+ projects along the way.
            </p>
            <p style={{ color: C.textMid, lineHeight: 1.85, marginBottom: "28px", fontSize: "15px" }}>
              I believe great UIs are invisible — they just feel right. My focus is always on
              performance, accessibility, and that last 1% polish that makes users smile.
            </p>

            {/* Bullet highlights */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
              {[
                ["⚛️", "React developer", "Building component-driven UIs"],
                ["🎯", "UI-focused",       "Every pixel has a purpose"],
                ["🧠", "Problem solver",   "Complex challenges, simple solutions"],
                ["🌐", "Open source",      "Love contributing & collaborating"],
              ].map(([icon, title, sub]) => (
                <div key={title} className="glass card-hover" style={{
                  display: "flex", alignItems: "center", gap: "14px",
                  padding: "12px 16px", borderRadius: "12px",
                  border: `1px solid ${C.border}`,
                }}>
                  <span style={{ fontSize: "20px", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <span style={{ fontWeight: 700, color: C.text, fontSize: "14px" }}>{title}</span>
                    <span style={{ color: C.textMid, fontSize: "13px" }}> — {sub}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["📍 Kathmandu, Nepal", "🎓 Self-taught", "💼 Freelance", "🌐 English & Nepali"].map(l => (
                <span key={l} style={{
                  padding: "5px 14px", borderRadius: "999px", fontSize: "12px", fontWeight: 600,
                  background: C.primaryGlow, color: C.primary,
                  border: `1px solid ${C.borderHover}`,
                }}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   4. SKILLS
═══════════════════════════════════════════════════ */
function Skills() {
  const [ref, vis] = useFadeIn();
  const [tab, setTab] = useState(0);

  return (
    <section id="skills" style={{ padding: "100px 24px", background: C.bg }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <SectionHeader eyebrow="Expertise" title="Skills & Technologies" gradient
          subtitle="A professional breakdown of my technical toolkit, organized by category." />

        {/* Icon grid — top */}
        <div ref={ref} style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
          gap: "14px", marginBottom: "48px",
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)",
          transition: "all 0.6s ease",
        }}>
          {[
            { icon: "⚛️", name: "React" },
            { icon: "🟨", name: "JavaScript" },
            { icon: "🌐", name: "HTML5" },
            { icon: "🎨", name: "CSS3" },
            { icon: "🌊", name: "Tailwind" },
            { icon: "🔷", name: "TypeScript" },
            { icon: "🐙", name: "GitHub" },
            { icon: "🖌️", name: "Figma" },
          ].map(({ icon, name }, i) => (
            <div key={name} className="glass card-hover" style={{
              padding: "20px 12px", borderRadius: "16px", textAlign: "center",
              border: `1px solid ${C.border}`, cursor: "default",
              transitionDelay: `${i * 50}ms`,
            }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>{icon}</div>
              <p style={{ fontSize: "12px", fontWeight: 700, color: C.textMid }}>{name}</p>
            </div>
          ))}
        </div>

        {/* Tab switcher */}
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "28px", flexWrap: "wrap" }}>
          {SKILL_CATEGORIES.map(({ label, icon }, i) => (
            <button key={label} onClick={() => setTab(i)} style={{
              padding: "9px 22px", borderRadius: "999px", border: "none", cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: "13px",
              background: tab === i ? C.gradientBtn : C.surface,
              color: tab === i ? "#fff" : C.textMid,
              boxShadow: tab === i ? `0 4px 18px ${C.primaryGlow}` : "none",
              transition: "all 0.25s",
            }}>{icon} {label}</button>
          ))}
        </div>

        {/* Skill bars panel */}
        <div className="glass" style={{
          borderRadius: "24px", padding: "36px 32px",
          border: `1px solid ${C.border}`,
          boxShadow: `0 8px 40px rgba(0,0,0,0.35)`,
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px 40px" }}
            className="skills-grid">
            {SKILL_CATEGORIES[tab].skills.map(({ name, pct, icon }, i) => (
              <div key={name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>{icon}</span>
                    <span style={{ fontWeight: 600, fontSize: "13px", color: C.text }}>{name}</span>
                  </span>
                  <span style={{ fontWeight: 800, fontSize: "13px", color: C.primary }}>{pct}%</span>
                </div>
                {/* Track */}
                <div style={{ height: "8px", borderRadius: "999px", background: C.surface, overflow: "hidden" }}>
                  <div className="skill-bar-fill" style={{
                    height: "100%", borderRadius: "999px",
                    width: vis ? `${pct}%` : "0%",
                    transitionDelay: `${i * 100}ms`,
                    background: pct >= 80
                      ? `linear-gradient(90deg, ${C.primary}, ${C.neon})`
                      : pct >= 65
                      ? `linear-gradient(90deg, ${C.primaryDeep}, ${C.accent})`
                      : `linear-gradient(90deg, ${C.accent}, #a78bfa)`,
                  }} />
                </div>
                <p style={{ fontSize: "11px", color: C.textDim, marginTop: "5px" }}>
                  {pct >= 85 ? "Expert" : pct >= 70 ? "Proficient" : pct >= 55 ? "Intermediate" : "Learning"}
                </p>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "28px",
            paddingTop: "20px", borderTop: `1px solid ${C.border}` }}>
            {[
              { label: "Expert (85%+)",     c: C.primary },
              { label: "Proficient (70–84%)",c: C.primaryDeep },
              { label: "Intermediate",       c: C.accent },
            ].map(({ label, c }) => (
              <span key={label} style={{ display: "flex", alignItems: "center", gap: "6px",
                fontSize: "11px", color: C.textMid, fontWeight: 500 }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:600px){.skills-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   5. PROJECTS
═══════════════════════════════════════════════════ */
function Projects() {
  const [ref, vis] = useFadeIn();
  return (
    <section id="projects" style={{ padding: "100px 24px", background: C.bgCard }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <SectionHeader eyebrow="Portfolio" title="Featured Projects" gradient
          subtitle="Real-world projects — designed, built, and shipped from scratch." />

        <div ref={ref} style={{
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}>
          {/* ── Empty state ── */}
          <div className="glass" style={{
            borderRadius: "28px",
            border: `1px dashed ${C.borderHover}`,
            padding: "80px 40px",
            textAlign: "center",
            boxShadow: `0 8px 40px rgba(0,0,0,0.25)`,
          }}>
            {/* Animated icon */}
            <div className="float" style={{
              fontSize: "72px", marginBottom: "28px",
              filter: `drop-shadow(0 0 20px ${C.primaryGlow})`,
            }}>🚧</div>

            <h3 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "1.6rem", color: C.text, marginBottom: "12px",
            }}>
              Projects Coming Soon
            </h3>

            <p style={{
              color: C.textMid, fontSize: "15px", lineHeight: 1.8,
              maxWidth: "420px", margin: "0 auto 32px",
            }}>
              I'm currently working on some exciting projects. Check back soon — great things are being built! 🛠️
            </p>

            {/* Progress dots */}
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "36px" }}>
              {[C.primary, C.accent, C.neon].map((c, i) => (
                <div key={i} style={{
                  width: "10px", height: "10px", borderRadius: "50%",
                  background: c,
                  animation: `pulse-glow 1.5s ease-in-out ${i * 0.3}s infinite`,
                  boxShadow: `0 0 12px ${c}`,
                }} />
              ))}
            </div>

            {/* Placeholder cards row */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px", maxWidth: "700px", margin: "0 auto",
            }}>
              {[1, 2, 3].map(n => (
                <div key={n} style={{
                  borderRadius: "16px", overflow: "hidden",
                  border: `1px solid ${C.border}`,
                  background: C.bgCard, opacity: 0.5,
                }}>
                  <div style={{
                    height: "90px",
                    background: `linear-gradient(135deg, ${C.primary}11, ${C.accent}11)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "50%",
                      background: `${C.primary}22`, border: `1px solid ${C.border}`,
                    }} />
                  </div>
                  <div style={{ padding: "14px" }}>
                    <div style={{ height: "10px", borderRadius: "6px", background: C.surface, marginBottom: "8px", width: "70%" }} />
                    <div style={{ height: "8px", borderRadius: "6px", background: C.surface, width: "90%" }} />
                    <div style={{ height: "8px", borderRadius: "6px", background: C.surface, width: "60%", marginTop: "6px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: "20px", overflow: "hidden",
        border: `1px solid ${hov ? p.color + "66" : C.border}`,
        background: C.bg,
        boxShadow: hov ? `0 20px 60px ${p.color}22` : "0 4px 20px rgba(0,0,0,0.3)",
        transform: hov ? "translateY(-8px)" : "translateY(0)",
        transition: "all 0.35s cubic-bezier(.4,0,.2,1)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Card image / banner */}
      <div style={{
        height: "160px", position: "relative", overflow: "hidden",
        background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "72px",
        transform: hov ? "scale(1.05)" : "scale(1)",
        transition: "transform 0.4s ease",
      }}>
        {p.emoji}
        {/* Hover overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(135deg, ${p.color}44, transparent)`,
          opacity: hov ? 1 : 0, transition: "opacity 0.3s",
          display: "flex", alignItems: "flex-end", justifyContent: "flex-end",
          padding: "12px",
        }}>
          <span style={{ fontSize: "12px", color: "#fff", fontWeight: 700,
            background: "rgba(0,0,0,0.5)", padding: "4px 10px", borderRadius: "6px" }}>
            Preview ↗
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "22px 22px 20px" }}>
        <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.1rem", fontWeight: 800,
          color: C.text, marginBottom: "8px" }}>{p.title}</h3>
        <p style={{ color: C.textMid, fontSize: "13px", lineHeight: 1.7, marginBottom: "14px" }}>{p.desc}</p>

        {/* Tech badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "18px" }}>
          {p.tech.map(t => (
            <span key={t} style={{
              padding: "3px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 700,
              background: C.primaryGlow, color: C.primary,
              border: `1px solid ${C.borderHover}`,
            }}>{t}</span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "10px" }}>
          <a href={p.demo} style={{
            flex: 1, padding: "9px 0", borderRadius: "10px", textAlign: "center",
            background: C.gradientBtn, color: "#fff",
            fontWeight: 700, fontSize: "12px", textDecoration: "none",
            boxShadow: `0 4px 16px ${C.primaryGlow}`,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => e.target.style.opacity = "0.85"}
          onMouseLeave={e => e.target.style.opacity = "1"}>
            Live Demo ↗
          </a>
          <a href={p.github} style={{
            flex: 1, padding: "9px 0", borderRadius: "10px", textAlign: "center",
            border: `1.5px solid ${C.border}`, color: C.textMid,
            fontWeight: 700, fontSize: "12px", textDecoration: "none",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.target.style.borderColor = C.primary; e.target.style.color = C.primary; }}
          onMouseLeave={e => { e.target.style.borderColor = C.border; e.target.style.color = C.textMid; }}>
            GitHub 🐙
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   6. CONTACT  (EmailJS powered — sends to Gmail)
   ─────────────────────────────────────────────────
   SETUP STEPS (one-time, takes ~5 minutes):
   1. Go to https://www.emailjs.com  → Sign up FREE
   2. Dashboard → Email Services → Add Service
      → Choose Gmail → connect monabhandari07@gmail.com
      → Copy the SERVICE ID  (e.g. "service_abc123")
   3. Dashboard → Email Templates → Create Template
      Paste this template body:
      ───────────────────────────────
      From: {{from_name}}
      Email: {{from_email}}
      Message: {{message}}
      ───────────────────────────────
      Set  "To Email"  =  monabhandari07@gmail.com
      → Save → Copy TEMPLATE ID (e.g. "template_xyz789")
   4. Dashboard → Account → Copy PUBLIC KEY
   5. Replace the 3 placeholder strings below ↓
═══════════════════════════════════════════════════ */

const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";   // ← paste here
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";  // ← paste here
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";   // ← paste here

function Contact() {
  const [ref, vis] = useFadeIn();
  const [form, setForm]       = useState({ name: "", email: "", message: "" });
  const [status, setStatus]   = useState("idle"); // idle | sending | success | error
  const [errMsg, setErrMsg]   = useState("");

  /* ── Load EmailJS SDK once ── */
  useEffect(() => {
  if (window.emailjs) return;
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
  script.onload = () => window.emailjs.init(EMAILJS_PUBLIC_KEY);
  document.head.appendChild(script);
}, []);

  /* ── Send handler ── */
  const handleSend = async () => {
    const { name, email, message } = form;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrMsg("Please fill in all fields."); return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrMsg("Please enter a valid email address."); return;
    }

    setErrMsg("");
    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, message },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch (e) {
      console.error("EmailJS error:", e);
      setErrMsg("Oops! Something went wrong. Please try again or email me directly.");
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <section id="contact" style={{
      padding: "100px 24px",
      background: `radial-gradient(ellipse 70% 50% at 50% 100%, ${C.accentGlow}, transparent), ${C.bg}`,
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <SectionHeader eyebrow="Say Hello" title="Get in Touch" gradient
          subtitle="Have a project or idea? I'd love to hear from you!" />

        <div ref={ref} style={{
          display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "32px", alignItems: "start",
          opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(30px)",
          transition: "all 0.7s ease",
        }} className="contact-grid">

          {/* ── Info side ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="glass card-hover" style={{
              padding: "24px", borderRadius: "18px", border: `1px solid ${C.border}`,
            }}>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1rem",
                color: C.text, marginBottom: "18px" }}>Contact Info</h3>
              {[
                ["📧", "Email",    "monabhandari07@gmail.com"],
                ["📍", "Location", "Kathmandu, Nepal"],
                ["⏱️", "Reply",    "Within 24 hours"],
              ].map(([icon, l, v]) => (
                <div key={l} style={{ display: "flex", gap: "12px", marginBottom: "14px", alignItems: "flex-start" }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "10px",
                    background: C.primaryGlow, display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 700, color: C.textDim,
                      textTransform: "uppercase", letterSpacing: "0.1em" }}>{l}</p>
                    <p style={{ fontSize: "13px", fontWeight: 600, color: C.text, marginTop: "2px",
                      wordBreak: "break-all" }}>{v}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="glass" style={{ padding: "20px", borderRadius: "18px", border: `1px solid ${C.border}` }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: C.textDim, textTransform: "uppercase",
                letterSpacing: "0.12em", marginBottom: "14px" }}>Find me on</p>
              <div style={{ display: "flex", gap: "10px" }}>
                {[
                  { label: "GitHub",   icon: "🐙" },
                  { label: "LinkedIn", icon: "💼" },
                  { label: "Twitter",  icon: "🐦" },
                ].map(({ label, icon }) => (
                  <a key={label} href="#" style={{
                    flex: 1, padding: "9px 0", borderRadius: "10px", textAlign: "center",
                    border: `1.5px solid ${C.border}`, color: C.textMid,
                    fontWeight: 700, fontSize: "11px", textDecoration: "none",
                    transition: "all 0.2s", display: "block",
                  }}
                  onMouseEnter={e => { e.target.style.borderColor = C.primary; e.target.style.color = C.primary; }}
                  onMouseLeave={e => { e.target.style.borderColor = C.border; e.target.style.color = C.textMid; }}>
                    {icon} {label}
                  </a>
                ))}
              </div>
            </div>

            {/* How it works info card */}
            <div style={{
              padding: "18px", borderRadius: "18px",
              background: `linear-gradient(135deg, ${C.primary}15, ${C.accent}10)`,
              border: `1px solid ${C.borderHover}`,
            }}>
              <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: C.text,
                marginBottom: "8px", fontSize: "13px" }}>📬 How it works</p>
              <p style={{ fontSize: "12px", color: C.textMid, lineHeight: 1.7 }}>
                When you hit <strong style={{ color: C.primary }}>Send Message</strong>,
                your message is delivered directly to{" "}
                <strong style={{ color: C.neon }}>monabhandari07@gmail.com</strong>{" "}
                via EmailJS — no backend needed!
              </p>
            </div>
          </div>

          {/* ── Form ── */}
          <div className="glass" style={{
            padding: "36px", borderRadius: "24px", border: `1px solid ${C.border}`,
            boxShadow: `0 8px 40px rgba(0,0,0,0.4)`,
          }}>

            {/* Success banner */}
            {status === "success" && (
              <div style={{
                marginBottom: "20px", padding: "16px", borderRadius: "14px",
                background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.35)",
                textAlign: "center",
              }}>
                <p style={{ fontSize: "22px", marginBottom: "6px" }}>🎉</p>
                <p style={{ color: "#22c55e", fontWeight: 700, fontSize: "15px" }}>
                  Message sent to Mona's Gmail!
                </p>
                <p style={{ color: "#4ade80", fontSize: "12px", marginTop: "4px" }}>
                  monabhandari07@gmail.com will reply within 24 hours.
                </p>
              </div>
            )}

            {/* Error banner */}
            {(status === "error" || errMsg) && (
              <div style={{
                marginBottom: "20px", padding: "14px", borderRadius: "12px",
                background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.3)",
                color: "#ef4444", fontSize: "13px", textAlign: "center",
              }}>
                ⚠️ {errMsg}
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Name */}
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: C.textDim,
                  textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                  Full Name *
                </label>
                <input
                  placeholder="Your full name"
                  value={form.name}
                  disabled={isSending}
                  onChange={e => { setForm({ ...form, name: e.target.value }); setErrMsg(""); }}
                />
              </div>

              {/* Email */}
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: C.textDim,
                  textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                  Your Email Address *
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  disabled={isSending}
                  onChange={e => { setForm({ ...form, email: e.target.value }); setErrMsg(""); }}
                />
                <p style={{ fontSize: "11px", color: C.textDim, marginTop: "5px" }}>
                  💡 Mona will reply to this address
                </p>
              </div>

              {/* Message */}
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: C.textDim,
                  textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                  Message *
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project or idea…"
                  value={form.message}
                  disabled={isSending}
                  onChange={e => { setForm({ ...form, message: e.target.value }); setErrMsg(""); }}
                  style={{ resize: "none" }}
                />
              </div>


              git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Mona3456/mona-portfolio.git
git push -u origin main

              {/* Send button */}
              <button
                onClick={handleSend}
                disabled={isSending}
                style={{
                  padding: "14px", borderRadius: "14px", border: "none",
                  cursor: isSending ? "not-allowed" : "pointer",
                  background: isSending ? C.surface : C.gradientBtn,
                  color: isSending ? C.textMid : "#fff",
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 800, fontSize: "15px",
                  boxShadow: isSending ? "none" : `0 6px 28px ${C.primaryGlow}`,
                  transition: "all 0.25s",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                }}
                onMouseEnter={e => { if (!isSending) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${C.primaryGlow}`; }}}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = isSending ? "none" : `0 6px 28px ${C.primaryGlow}`; }}
              >
                {isSending ? (
                  <>
                    <span style={{
                      width: "16px", height: "16px", border: `2px solid ${C.textMid}`,
                      borderTopColor: C.primary, borderRadius: "50%",
                      animation: "spin-slow 0.8s linear infinite", display: "inline-block",
                    }} />
                    Sending…
                  </>
                ) : (
                  <>📨 Send Message to Mona</>
                )}
              </button>

              <p style={{ textAlign: "center", fontSize: "11px", color: C.textDim }}>
                🔒 Powered by EmailJS · No data stored · Delivered to Gmail
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   7. FOOTER
═══════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ background: C.bgCard, borderTop: `1px solid ${C.border}`, padding: "32px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex",
        flexDirection: "column", alignItems: "center", gap: "16px" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "20px" }}>
          <span className="shimmer-text">Mona</span>
          <span style={{ color: C.primary }}>.</span>
        </span>
        <div style={{ display: "flex", gap: "20px" }}>
          {["GitHub", "LinkedIn", "Twitter"].map(s => (
            <a key={s} href="#" style={{
              color: C.textMid, fontWeight: 600, fontSize: "13px", textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={e => e.target.style.color = C.primary}
            onMouseLeave={e => e.target.style.color = C.textMid}>
              {s}
            </a>
          ))}
        </div>
        <p style={{ color: C.textDim, fontSize: "12px" }}>
          © 2026 Mona Bhandari · Crafted with React &amp; lots of ☕
        </p>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════ */
export default function App() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          const name = NAV_LINKS.find(l => l.toLowerCase() === e.target.id);
          if (name) setActive(name);
        }
      }),
      { threshold: 0.35 }
    );
    NAV_LINKS.forEach(l => {
      const el = document.getElementById(l.toLowerCase());
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <GlobalStyles />
      <Navbar active={active} setActive={setActive} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
