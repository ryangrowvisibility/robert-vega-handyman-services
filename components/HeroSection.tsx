"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100dvh",
        background: "var(--bg)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
      aria-label="Hero"
    >
      {/* Split-screen: left text, right photo */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "42%",
          height: "100%",
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <Image
          src="https://s3-media0.fl.yelpcdn.com/bphoto/ogU_K05DNa6atEumam3dwg/l.jpg"
          alt=""
          fill
          priority
          style={{ objectFit: "cover" }}
          sizes="42vw"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, var(--bg) 0%, transparent 30%)",
          }}
        />
      </div>

      {/* Decorative "84" */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-0.04em",
          bottom: "-0.05em",
          fontFamily: "var(--font-hanken), sans-serif",
          fontWeight: 800,
          fontSize: "clamp(240px, 28vw, 420px)",
          lineHeight: 1,
          color: "oklch(0.52 0.13 42 / 0.06)",
          userSelect: "none",
          letterSpacing: "-0.04em",
          zIndex: 0,
        }}
      >
        84
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 24px 80px",
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        <div style={{ maxWidth: "580px" }}>
          {/* Identity badges */}
          <div
            className="fade-in"
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "28px",
              animationDelay: "0.05s",
            }}
          >
            {["Latinx-Owned", "LGBTQ+-Friendly"].map((badge) => (
              <span
                key={badge}
                style={{
                  background: "var(--accent-light)",
                  color: "var(--accent)",
                  border: "1px solid oklch(0.52 0.13 42 / 0.25)",
                  padding: "5px 14px",
                  borderRadius: "100px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                }}
              >
                {badge}
              </span>
            ))}
          </div>

          <h1
            className="fade-up"
            style={{
              fontFamily: "var(--font-hanken), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.25rem, 5.5vw, 3.75rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "var(--text)",
              marginBottom: "20px",
              animationDelay: "0.1s",
            }}
          >
            Merced&apos;s Most
            <br />
            <span style={{ color: "var(--accent)" }}>Trusted Handyman.</span>
          </h1>

          <p
            className="fade-up"
            style={{
              fontFamily: "var(--font-literata), serif",
              color: "var(--text-muted)",
              fontSize: "1.125rem",
              lineHeight: 1.7,
              marginBottom: "32px",
              animationDelay: "0.18s",
              maxWidth: "480px",
            }}
          >
            Robert Vega has 84 five-star reviews because he shows up, stays on
            budget, and treats every home like it&apos;s his own. Any project.
            Any size.
          </p>

          {/* Stats row */}
          <div
            className="fade-up"
            style={{
              display: "flex",
              gap: "32px",
              flexWrap: "wrap",
              marginBottom: "40px",
              animationDelay: "0.24s",
            }}
          >
            {[
              { v: "84", l: "Five-Star Reviews" },
              { v: "4.7★", l: "Google Rating" },
              { v: "7 Days", l: "a Week" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  style={{
                    fontFamily: "var(--font-hanken), sans-serif",
                    fontWeight: 800,
                    fontSize: "1.5rem",
                    color: "var(--text)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.v}
                </div>
                <div
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    marginTop: "2px",
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="fade-up"
            style={{
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
              animationDelay: "0.3s",
            }}
          >
            <a
              href="tel:+12097566785"
              style={{
                background: "var(--accent)",
                color: "white",
                padding: "16px 36px",
                borderRadius: "8px",
                fontSize: "1.0625rem",
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "var(--font-hanken), sans-serif",
                transition: "background 0.2s ease, transform 0.16s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              Call Robert: (209) 756-6785
            </a>
            <a
              href="#services"
              style={{
                color: "var(--text)",
                padding: "16px 28px",
                borderRadius: "8px",
                fontSize: "0.9375rem",
                fontWeight: 600,
                textDecoration: "none",
                border: "1px solid var(--border)",
                transition: "border-color 0.2s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
