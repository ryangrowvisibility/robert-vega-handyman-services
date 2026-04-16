export default function AboutSection() {
  return (
    <section
      id="about"
      style={{ background: "var(--bg)", padding: "96px 24px" }}
      aria-labelledby="about-heading"
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1.1fr",
          gap: "80px",
          alignItems: "center",
        }}
      >
        {/* Right: story */}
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
            About Robert
          </p>
          <h2
            id="about-heading"
            style={{
              fontFamily: "var(--font-hanken), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            Your Go-To Guy
            <br />
            in Merced
          </h2>
          <p
            style={{
              fontFamily: "var(--font-literata), serif",
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.75,
              marginBottom: "18px",
              maxWidth: "480px",
            }}
          >
            Robert Vega serves all of Merced and the surrounding area with the
            kind of care that turns first-time customers into regulars. He
            communicates directly, stays within his promised timeline and
            budget, and treats every client with respect — no matter the job.
          </p>
          <p
            style={{
              fontFamily: "var(--font-literata), serif",
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.75,
              maxWidth: "480px",
            }}
          >
            Latinx-owned and LGBTQ+-friendly, Robert&apos;s business is built on
            long-term relationships. He accepts credit cards and serves both
            residential and commercial clients across the Merced area.
          </p>
        </div>

        {/* Left: stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
          }}
        >
          {[
            { val: "84", label: "Five-Star Google Reviews" },
            { val: "4.7★", label: "Average Rating" },
            { val: "7 Days", label: "a Week, 7am–8pm" },
            { val: "Any Job", label: "Big or Small" },
            { val: "Latinx-Owned", label: "Community Business" },
            { val: "Credit Cards", label: "Accepted" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: "var(--surface)",
                borderRadius: "10px",
                padding: "20px 22px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-hanken), sans-serif",
                  fontWeight: 800,
                  fontSize: "1.125rem",
                  color: "var(--text)",
                  letterSpacing: "-0.02em",
                  marginBottom: "4px",
                }}
              >
                {item.val}
              </div>
              <div
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.8125rem",
                  lineHeight: 1.4,
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
