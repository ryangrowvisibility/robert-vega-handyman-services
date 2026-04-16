export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "var(--surface)",
        padding: "48px 24px",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-hanken), sans-serif",
              fontWeight: 800,
              fontSize: "1.0625rem",
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: "4px",
            }}
          >
            Robert Vega Handyman Services
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem" }}>
            Merced, CA · (209) 756-6785 · Mon–Sun 7am–8pm
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <ul
            style={{
              display: "flex",
              gap: "24px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {[
              ["Services", "#services"],
              ["Work", "#work"],
              ["About", "#about"],
              ["Yelp", "https://www.yelp.com/biz/robert-vega-handyman-services-merced"],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p style={{ color: "oklch(0.65 0.02 70)", fontSize: "0.8125rem" }}>
          © {year} Robert Vega Handyman Services
        </p>
      </div>
    </footer>
  );
}
