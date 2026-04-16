"use client";

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{ background: "var(--bg)", padding: "96px 24px" }}
      aria-labelledby="contact-heading"
    >
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-hanken), sans-serif",
            fontWeight: 700,
            fontSize: "0.8125rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "12px",
          }}
        >
          Get in Touch
        </p>
        <h2
          id="contact-heading"
          style={{
            fontFamily: "var(--font-hanken), sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            letterSpacing: "-0.03em",
            color: "var(--text)",
            lineHeight: 1.05,
            marginBottom: "16px",
          }}
        >
          Let&apos;s Get to Work
        </h2>
        <p
          style={{
            fontFamily: "var(--font-literata), serif",
            color: "var(--text-muted)",
            fontSize: "1.0625rem",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "480px",
            margin: "0 auto 40px",
          }}
        >
          Call or text Robert for a free estimate. Available Monday through
          Sunday, 7am to 8pm. Credit cards accepted.
        </p>
        <a
          href="tel:+12097566785"
          aria-label="Call Robert Vega at (209) 756-6785"
          style={{
            display: "inline-block",
            background: "var(--accent)",
            color: "white",
            padding: "18px 52px",
            borderRadius: "10px",
            fontSize: "1.25rem",
            fontWeight: 700,
            textDecoration: "none",
            fontFamily: "var(--font-hanken), sans-serif",
            transition: "background 0.2s ease, transform 0.16s ease, box-shadow 0.2s ease",
            boxShadow: "0 4px 18px oklch(0.52 0.13 42 / 0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-hover)";
            e.currentTarget.style.boxShadow = "0 8px 28px oklch(0.52 0.13 42 / 0.4)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--accent)";
            e.currentTarget.style.boxShadow = "0 4px 18px oklch(0.52 0.13 42 / 0.3)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
          onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
          onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
        >
          (209) 756-6785
        </a>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.8125rem",
            marginTop: "16px",
            fontWeight: 500,
          }}
        >
          Mon–Sun · 7am–8pm · Free estimates · Credit cards accepted
        </p>
      </div>
    </section>
  );
}
