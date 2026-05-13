import { PROJECTS } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: "var(--bg2)", position: "relative", overflow: "hidden" }}>
      <div className="orb" style={{ width: 400, height: 400, background: "rgba(232,64,154,0.1)", top: -50, right: -50 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 24 }}>
          <div>
            <div className="section-tag">Projects</div>
            <h2 className="section-title">Work I'm <span>proud of.</span></h2>
          </div>
          <p className="section-sub" style={{ textAlign: "right", maxWidth: 300 }}>
            A selection of side projects and professional work.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(480px, 1fr))", gap: 24 }}>
          {PROJECTS.map((p, i) => (
            <div key={p.title} className="card" style={{ padding: 0, overflow: "hidden" }}>

              {/* Gradient banner */}
              <div style={{
                height: 160, background: p.gradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 64, position: "relative", overflow: "hidden",
              }}>
                {/* Decorative circles */}
                <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.08)", top: -40, right: -60 }} />
                <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.06)", bottom: -30, left: -20 }} />
                <span style={{ position: "relative", zIndex: 1, filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }}>{p.icon}</span>

                {/* Project number */}
                <div style={{
                  position: "absolute", top: 16, right: 16,
                  fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700,
                  color: "rgba(255,255,255,0.12)", lineHeight: 1,
                }}>0{i + 1}</div>
              </div>

              {/* Content */}
              <div style={{ padding: 28 }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 10 }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7, marginBottom: 20 }}>
                  {p.desc}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{
                      fontSize: 11, fontWeight: 600, letterSpacing: "0.06em",
                      textTransform: "uppercase", padding: "4px 12px",
                      borderRadius: 99, background: "var(--bg3)",
                      border: "1px solid var(--border)", color: "var(--muted)",
                    }}>{t}</span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: "flex", gap: 10 }}>
                  <a href={p.demo} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: 13, padding: "10px 20px", textDecoration: "none" }}>
                    Live Demo ↗
                  </a>
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: 13, padding: "10px 20px", textDecoration: "none" }}>
                    GitHub →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a href="https://github.com/chartak26" target="_blank" rel="noreferrer" className="btn-outline" style={{ textDecoration: "none" }}>
            View All Projects on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}