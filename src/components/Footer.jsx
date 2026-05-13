import { PERSONAL } from "../data";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", padding: "40px 0" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <span style={{
            fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700,
            background: "linear-gradient(135deg, #e8409a, #3b6cf6)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            {PERSONAL.name}.
          </span>
          <p style={{ fontSize: 13, color: "var(--faint)", marginTop: 4 }}>
            Designed & built with ❤️ in Kolkata
          </p>
        </div>

        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          {PERSONAL.socials.map(({ name, url }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" style={{
              fontSize: 13, color: "var(--faint)", textDecoration: "none", transition: "color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--pink)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--faint)"}>
              {name}
            </a>
          ))}
        </div>

        <p style={{ fontSize: 13, color: "var(--faint)" }}>
          © {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}