const reviews = [
  {
    quote:
      "Robert repaired my home with exceptional detail and effort. He&apos;s my go-to for all home improvements — I appreciate everything he does for me.",
    context: "Long-Term Customer",
    stars: 5,
  },
  {
    quote:
      "Robert is now my number-one recommended handyman. Respectful, knowledgeable, efficient, and direct communication from start to finish.",
    context: "First-Time Customer",
    stars: 5,
  },
  {
    quote:
      "I&apos;ve hired Robert for multiple projects over the years. Always respectful, always knowledgeable, always within the promised timeline and budget.",
    context: "Repeat Customer, Multiple Projects",
    stars: 5,
  },
];

export default function ReviewsSection() {
  return (
    <section
      style={{
        background: "var(--text)",
        padding: "96px 24px",
      }}
      aria-labelledby="reviews-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: "64px",
            alignItems: "start",
          }}
        >
          {/* Left: headline */}
          <div>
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
              Reviews
            </p>
            <h2
              id="reviews-heading"
              style={{
                fontFamily: "var(--font-hanken), sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
                color: "white",
                lineHeight: 1.05,
                marginBottom: "20px",
              }}
            >
              84 Reasons
              <br />
              to Call Robert
            </h2>
            <a
              href="https://www.yelp.com/biz/robert-vega-handyman-services-merced"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "oklch(0.7 0.04 80)",
                fontSize: "0.875rem",
                textDecoration: "none",
                borderBottom: "1px solid oklch(1 0 0 / 0.15)",
                paddingBottom: "2px",
                fontWeight: 500,
              }}
            >
              Read all reviews →
            </a>
          </div>

          {/* Right: review cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {reviews.map((r, i) => (
              <blockquote
                key={i}
                style={{
                  background: "oklch(1 0 0 / 0.05)",
                  border: "1px solid oklch(1 0 0 / 0.08)",
                  borderRadius: "12px",
                  padding: "28px 32px",
                  margin: 0,
                }}
              >
                <div
                  style={{
                    color: "var(--accent)",
                    fontSize: "0.875rem",
                    letterSpacing: "0.1em",
                    marginBottom: "12px",
                  }}
                  aria-label={`${r.stars} stars`}
                >
                  {"★".repeat(r.stars)}
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-literata), serif",
                    color: "oklch(0.88 0.01 80)",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    fontStyle: "italic",
                    marginBottom: "16px",
                  }}
                >
                  &ldquo;{r.quote}&rdquo;
                </p>
                <footer
                  style={{
                    fontFamily: "var(--font-hanken), sans-serif",
                    fontWeight: 600,
                    fontSize: "0.8125rem",
                    color: "oklch(0.58 0.04 70)",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  — {r.context}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
