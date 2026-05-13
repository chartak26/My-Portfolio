import { useState, useEffect } from "react";
import { PERSONAL } from "../data";

const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      for (const id of NAV_LINKS) {
        const el = document.getElementById(id.toLowerCase());
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom > 100) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setActive(id);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? "rgba(14,12,26,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      transition: "all 0.3s",
    }}>
      <div className="container" style={{ height: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ background: "none", border: "none", cursor: "pointer" }}>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 700,
            background: "linear-gradient(135deg, #e8409a, #3b6cf6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            {PERSONAL.name}<span style={{ WebkitTextFillColor: "#e8409a" }}>.</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: "none", border: "none",
              fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500,
              letterSpacing: "0.03em", padding: "8px 14px", borderRadius: 8,
              color: active === l ? "#fff" : "var(--muted)",
              background: active === l ? "rgba(232,64,154,0.15)" : "transparent",
              transition: "all 0.2s",
            }}>{l}</button>
          ))}
          <button className="btn-primary" style={{ marginLeft: 8, padding: "10px 22px", fontSize: 13 }} onClick={() => scrollTo("Contact")}>
            Hire Me ✨
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: "none", background: "none", border: "1px solid var(--border)",
          borderRadius: 8, padding: "8px 10px", color: "var(--text)",
        }} className="show-mobile">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: "var(--bg2)", borderTop: "1px solid var(--border)",
          padding: "16px 24px", display: "flex", flexDirection: "column", gap: 4,
        }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: "none", border: "none", textAlign: "left",
              fontFamily: "var(--font-body)", fontSize: 16, fontWeight: 500,
              color: active === l ? "var(--pink)" : "var(--text)",
              padding: "12px 0", borderBottom: "1px solid var(--border)",
            }}>{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}