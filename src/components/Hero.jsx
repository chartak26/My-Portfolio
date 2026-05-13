import { PERSONAL } from "../data";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      paddingTop: 80, position: "relative", overflow: "hidden",
    }} className="grid-bg">

      {/* Background orbs */}
      <div className="orb" style={{ width: 600, height: 600, background: "rgba(232,64,154,0.18)", top: -100, left: -200 }} />
      <div className="orb" style={{ width: 500, height: 500, background: "rgba(59,108,246,0.15)", bottom: -100, right: -100 }} />
      <div className="orb" style={{ width: 300, height: 300, background: "rgba(124,58,237,0.12)", top: "40%", left: "40%" }} />

      <div className="container" style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}>
        <div className="two-col" style={{ display: "flex", alignItems: "center", gap: 60 }}>

          {/* Left content */}
          <div style={{ flex: 1 }}>
            {/* Status badge */}
            <div className="fade-up d1" style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
              borderRadius: 99, padding: "8px 18px", marginBottom: 32,
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: "50%", background: "#10b981",
                animation: "pulse-glow 2s infinite",
              }} />
              <span style={{ fontSize: 13, fontWeight: 500, color: "#10b981" }}>
                Open to opportunities
              </span>
            </div>

            {/* Headline */}
            <h1 className="fade-up d2" style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(44px, 7vw, 80px)",
              fontWeight: 700, lineHeight: 1.05,
              letterSpacing: "-0.03em", marginBottom: 24,
            }}>
              Building<br />
              <span style={{
                background: "linear-gradient(135deg, #e8409a 0%, #3b6cf6 50%, #10b981 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>digital magic.</span>
            </h1>

            <p className="fade-up d3" style={{
              fontSize: 18, color: "var(--muted)", lineHeight: 1.75,
              maxWidth: 500, marginBottom: 40,
            }}>
              I'm <strong style={{ color: "var(--text)" }}>{PERSONAL.name}</strong> — a {PERSONAL.title} crafting beautiful, fast, and meaningful web experiences.
            </p>

            <div className="fade-up d4" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 56 }}>
              <button className="btn-primary" onClick={() => scrollTo("projects")}>
                View My Work →
              </button>
              <button className="btn-outline" onClick={() => scrollTo("contact")}>
                Let's Talk
              </button>
            </div>

            {/* Stats */}
            <div className="fade-up d5" style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
              {PERSONAL.stats.map(({ num, label }) => (
                <div key={label}>
                  <div style={{
                    fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700,
                    background: "linear-gradient(135deg, var(--pink), var(--blue))",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>{num}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Floating card visual */}
          <div className="hide-mobile" style={{ flex: "0 0 380px", position: "relative" }}>
            {/* Main avatar card */}
            <div style={{
              width: 320, height: 320, margin: "0 auto",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #e8409a, #3b6cf6, #10b981)",
              padding: 4, animation: "float 4s ease-in-out infinite",
            }}>
              <div style={{
                width: "100%", height: "100%", borderRadius: "50%",
                background: "var(--bg2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 100,
              }}>👨‍💻</div>
            </div>

            {/* Floating badges */}
            <div style={{
              position: "absolute", top: 30, right: -20,
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)", padding: "12px 18px",
              animation: "float 3.5s ease-in-out infinite 0.5s",
            }}>
              <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 2 }}>Tech Stack</div>
              <div style={{ display: "flex", gap: 6 }}>
                {["⚛️", "🟢", "🐍", "🗄️"].map((e, i) => (
                  <span key={i} style={{ fontSize: 18 }}>{e}</span>
                ))}
              </div>
            </div>

            <div style={{
              position: "absolute", bottom: 40, left: -30,
              background: "linear-gradient(135deg, var(--pink), var(--blue))",
              borderRadius: "var(--radius-md)", padding: "14px 20px",
              animation: "float 4.5s ease-in-out infinite 1s",
            }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 2 }}>Projects Shipped</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "#fff" }}>20+</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}