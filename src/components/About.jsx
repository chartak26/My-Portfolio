import { PERSONAL } from "../data";

export default function About() {
  return (
    <section id="about" className="section" style={{ background: "var(--bg2)", position: "relative", overflow: "hidden" }}>
      <div className="orb" style={{ width: 400, height: 400, background: "rgba(124,58,237,0.12)", top: 0, right: 0 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="two-col" style={{ display: "flex", gap: 80, alignItems: "center" }}>

          {/* Image side */}
          <div className="hide-mobile" style={{ flex: "0 0 420px" }}>
            <div style={{ position: "relative" }}>
              {/* Decorative ring */}
              <div style={{
                position: "absolute", inset: -16,
                border: "2px dashed rgba(232,64,154,0.25)",
                borderRadius: "50%",
                animation: "spin-slow 20s linear infinite",
              }} />
              <div style={{
                width: "100%", aspectRatio: "1",
                background: "linear-gradient(135deg, var(--bg3) 0%, var(--surface) 100%)",
                borderRadius: "50%",
                border: "2px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 110,
              }}>🧑‍💻</div>

              {/* Floating chips */}
              {[
                { label: "React", emoji: "⚛️", top: "8%", right: "-10%", color: "var(--blue)" },
                { label: "Java", emoji: "🐍", bottom: "15%", left: "-12%", color: "var(--green)" },
                { label: "Node.js", emoji: "🟢", top: "60%", right: "-14%", color: "var(--amber)" },
              ].map(({ label, emoji, top, bottom, left, right, color }) => (
                <div key={label} style={{
                  position: "absolute", top, bottom, left, right,
                  background: "var(--surface)", border: `1px solid ${color}44`,
                  borderRadius: 99, padding: "8px 16px",
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 13, fontWeight: 600, color,
                  animation: "float 4s ease-in-out infinite",
                  boxShadow: `0 0 20px ${color}22`,
                }}>
                  <span>{emoji}</span> {label}
                </div>
              ))}
            </div>
          </div>

          {/* Text side */}
          <div style={{ flex: 1 }}>
            <div className="section-tag">About Me</div>
            <h2 className="section-title">
              A developer who<br /><span>loves the craft.</span>
            </h2>
            <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.8, marginBottom: 16 }}>
              {PERSONAL.bio1}
            </p>
            <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.8, marginBottom: 36 }}>
              {PERSONAL.bio2}
            </p>

            {/* Quick facts */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 36 }}>
              {[
                { label: "📍 Location", value: PERSONAL.location },
                { label: "⏰ Timezone", value: PERSONAL.timezone },
                { label: "💼 Status", value: "Open to Work" },
                { label: "🎓 Degree", value: "B.Tech IT" },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  background: "var(--surface)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", padding: "14px 18px",
                }}>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn-primary">📄 Download CV</button>
              <button className="btn-outline" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Say Hello 👋
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}