import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: "var(--bg)", position: "relative", overflow: "hidden" }}>
      <div className="orb" style={{ width: 450, height: 450, background: "rgba(16,185,129,0.08)", top: 0, left: -100 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 24 }}>
          <div>
            <div className="section-tag">Experience</div>
            <h2 className="section-title">Where I've <span>worked.</span></h2>
          </div>
          <button type="button" style={{
            fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600,
            color: "var(--pink)", border: "1px solid rgba(232,64,154,0.3)",
            borderRadius: 8, padding: "10px 20px", textDecoration: "none",
            transition: "all 0.2s", cursor: "pointer", background: "transparent",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(232,64,154,0.1)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            Download Resume ↓
          </button>
        </div>

        <div style={{ position: "relative" }}>
          {/* Vertical timeline line */}
          <div style={{
            position: "absolute", left: 24, top: 0, bottom: 0,
            width: 2,
            background: "linear-gradient(180deg, var(--pink), var(--blue), var(--green))",
            borderRadius: 99,
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {EXPERIENCE.map((e, i) => (
              <div key={e.role} style={{
                display: "flex", gap: 40,
                paddingBottom: i < EXPERIENCE.length - 1 ? 48 : 0,
              }}>
                {/* Timeline dot */}
                <div style={{ width: 50, flexShrink: 0, paddingTop: 18, display: "flex", justifyContent: "center" }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%",
                    background: e.color, border: "3px solid var(--bg)",
                    boxShadow: `0 0 16px ${e.color}88`,
                    flexShrink: 0,
                  }} />
                </div>

                {/* Content card */}
                <div style={{ flex: 1 }}>
                  <div className="card" style={{
                    borderLeft: `3px solid ${e.color}`,
                    borderRadius: "0 var(--radius-lg) var(--radius-lg) 0",
                  }}>
                    {/* Header */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
                      <div>
                        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
                          {e.role}
                        </h3>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{
                            fontSize: 14, fontWeight: 600, color: e.color,
                          }}>@ {e.company}</span>
                        </div>
                      </div>
                      <span style={{
                        fontSize: 12, fontWeight: 600, padding: "6px 14px",
                        borderRadius: 99, background: e.bg, color: e.color,
                        whiteSpace: "nowrap",
                      }}>{e.period}</span>
                    </div>
                    <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.75 }}>{e.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education strip */}
        <div style={{
          marginTop: 64, padding: 32,
          background: "linear-gradient(135deg, rgba(232,64,154,0.08), rgba(59,108,246,0.08))",
          border: "1px solid var(--border)", borderRadius: "var(--radius-xl)",
          display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap",
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: "var(--radius-md)",
            background: "linear-gradient(135deg, var(--pink), var(--blue))",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0,
          }}>🎓</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Education</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
              B.Tech in Information Technology
            </h3>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>University Of Kalyani, Kalyani· 2022 – 2026 · CGPA: 7.7/10</p>
          </div>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "8px 18px", borderRadius: 99,
            background: "var(--green-light)", color: "var(--green)",
          }}>Graduated 🎉</span>
        </div>
      </div>
    </section>
  );
}