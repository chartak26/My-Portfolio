import { useState } from "react";
import { PERSONAL } from "../data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section" style={{ background: "var(--bg2)", position: "relative", overflow: "hidden" }}>
      {/* Orbs */}
      <div className="orb" style={{ width: 500, height: 500, background: "rgba(232,64,154,0.15)", top: -100, right: -100 }} />
      <div className="orb" style={{ width: 400, height: 400, background: "rgba(59,108,246,0.1)", bottom: -100, left: -100 }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="section-tag" style={{ margin: "0 auto 20px" }}>Contact</div>
          <h2 className="section-title">Let's build <span>something great.</span></h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>
            Have a project? Looking for a developer? I'd love to hear from you.
          </p>
        </div>

        <div className="two-col" style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>

          {/* Left info */}
          <div style={{ flex: "0 0 340px" }}>
            {/* Contact info cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
              {[
                { icon: "📧", label: "Email", value: PERSONAL.email, color: "var(--pink)", bg: "var(--pink-light)" },
                { icon: "📍", label: "Location", value: PERSONAL.location, color: "var(--blue)", bg: "var(--blue-light)" },
                { icon: "⏰", label: "Timezone", value: PERSONAL.timezone, color: "var(--green)", bg: "var(--green-light)" },
                { icon: "⚡", label: "Response Time", value: "Within 24 hours", color: "var(--amber)", bg: "var(--amber-light)" },
              ].map(({ icon, label, value, color, bg }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "center", gap: 16,
                  background: "var(--surface)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", padding: "16px 20px",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = color}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "var(--radius-sm)",
                    background: bg, display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 20, flexShrink: 0,
                  }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em" }}>Find me on</p>
              <div style={{ display: "flex", gap: 10 }}>
                {PERSONAL.socials.map(({ name, url }) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" style={{
                    fontSize: 13, fontWeight: 600, padding: "10px 18px",
                    borderRadius: "var(--radius-md)", border: "1px solid var(--border)",
                    background: "var(--surface)", color: "var(--muted)",
                    textDecoration: "none", transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--pink)"; e.currentTarget.style.color = "var(--pink)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}>
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right form */}
          <div style={{ flex: 1 }}>
            {sent ? (
              <div style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(59,108,246,0.1))",
                border: "1px solid rgba(16,185,129,0.3)", borderRadius: "var(--radius-xl)",
                padding: "60px 40px", textAlign: "center",
              }}>
                <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ color: "var(--muted)", fontSize: 15 }}>I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{
                background: "var(--surface)", border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl)", padding: 36,
                display: "flex", flexDirection: "column", gap: 18,
              }}>
                <div style={{ display: "flex", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 13, color: "var(--muted)", display: "block", marginBottom: 8 }}>Your Name</label>
                    <input required className="input-field" placeholder="John Doe"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 13, color: "var(--muted)", display: "block", marginBottom: 8 }}>Email Address</label>
                    <input required type="email" className="input-field" placeholder="john@example.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 13, color: "var(--muted)", display: "block", marginBottom: 8 }}>Your Message</label>
                  <textarea required className="input-field" rows={6} placeholder="Tell me about your project..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ resize: "vertical" }} />
                </div>
                <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start", fontSize: 15, padding: "15px 36px" }}>
                  Send Message 🚀
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}