import { SKILLS } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: "var(--bg)", position: "relative", overflow: "hidden" }}>
      <div className="orb" style={{ width: 500, height: 500, background: "rgba(59,108,246,0.1)", bottom: -100, left: -100 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="section-tag" style={{ margin: "0 auto 20px" }}>Skills</div>
          <h2 className="section-title">Tools of <span>the trade.</span></h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>
            Technologies I use to bring ideas to life — from pixel to production.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {SKILLS.map(({ category, icon, color, bg, items }) => (
            <div key={category} className="card" style={{ position: "relative", overflow: "hidden" }}>
              {/* Gradient top border */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, ${color}, transparent)`,
                borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
              }} />

              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "var(--radius-md)",
                  background: bg, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 24,
                }}>
                  {icon}
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>{category}</h3>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>{items.length} technologies</span>
                </div>
              </div>

              {/* Skill chips */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map(skill => (
                  <span key={skill} style={{
                    fontSize: 13, fontWeight: 500,
                    padding: "7px 14px", borderRadius: 99,
                    background: "var(--bg3)", border: "1px solid var(--border)",
                    color: "var(--muted)", transition: "all 0.2s", cursor: "default",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = color;
                    e.currentTarget.style.color = color;
                    e.currentTarget.style.background = bg;
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.color = "var(--muted)";
                    e.currentTarget.style.background = "var(--bg3)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Extra tech row */}
        <div style={{ marginTop: 48, textAlign: "center" }}>
          <p style={{ fontSize: 13, color: "var(--faint)", marginBottom: 20 }}>Also familiar with</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {["Next.js", "Vite", "Linux", "CI/CD", "Kubernetes", "Firebase",  "Redux"].map(t => (
              <span key={t} style={{
                fontSize: 12, fontWeight: 500, padding: "5px 14px",
                borderRadius: 99, border: "1px solid var(--border)",
                color: "var(--faint)", background: "transparent",
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}