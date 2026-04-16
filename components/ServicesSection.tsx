"use client";

const services = [
  {
    name: "Drywall Installation & Repair",
    desc: "Full drywall work including mold remediation — Robert identifies waterlogged walls and treats before closing.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" /></svg>,
  },
  {
    name: "Painting",
    desc: "Interior painting with professional surface prep for results that last.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>,
  },
  {
    name: "Electrical",
    desc: "Residential electrical work handled safely and professionally.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
  },
  {
    name: "Carpentry",
    desc: "Custom shelves, cabinets, wall-mounted TV systems, and finish carpentry.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3h18v4H3zM3 10h18M3 17h18M3 7v10M21 7v10" /></svg>,
  },
  {
    name: "Fencing",
    desc: "Fence installation and repair for residential and commercial properties.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21V7l4-4 4 4V3l4 4v14M3 21h18M7 21V11M15 21V11M11 21V7" /></svg>,
  },
  {
    name: "Mold Removal",
    desc: "Opens walls to find and treat mold, seals with mold-killing sealant before closing.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  },
  {
    name: "Window & Door Repair",
    desc: "Window boarding, door repair, and doorknob and lock replacement.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3h18v18H3zM3 9h18M9 9v12" /></svg>,
  },
  {
    name: "Dump Runs",
    desc: "Junk and debris removal — he hauls it away so you don't have to.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" /></svg>,
  },
  {
    name: "General Home Improvement",
    desc: "Small repairs, appliance installation, TV mounting, and anything else your home needs.",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{ background: "var(--bg)", padding: "96px 24px" }}
      aria-labelledby="services-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "56px", maxWidth: "520px" }}>
          <p
            style={{
              fontFamily: "var(--font-hanken), sans-serif",
              fontWeight: 700,
              fontSize: "0.8125rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "10px",
            }}
          >
            Services
          </p>
          <h2
            id="services-heading"
            style={{
              fontFamily: "var(--font-hanken), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              lineHeight: 1.1,
              marginBottom: "14px",
            }}
          >
            Any Project.
            <br />
            Any Size.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-literata), serif",
              color: "var(--text-muted)",
              fontSize: "1rem",
              lineHeight: 1.7,
            }}
          >
            Robert handles everything from a single doorknob to a full room
            renovation — and he accepts credit cards.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {services.map((svc, i) => (
            <ServiceCard key={svc.name} svc={svc} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ svc, i }: { svc: (typeof services)[0]; i: number }) {
  return (
    <div
      style={{
        background: "var(--surface)",
        borderRadius: "12px",
        padding: "24px",
        display: "flex",
        gap: "16px",
        alignItems: "flex-start",
        transition: "transform 0.22s ease, box-shadow 0.22s ease",
        animationDelay: `${0.04 * (i % 5)}s`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 6px 20px oklch(0 0 0 / 0.06)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          minWidth: "40px",
          background: "var(--accent-light)",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--accent)",
        }}
      >
        <div style={{ width: "20px", height: "20px" }}>{svc.icon}</div>
      </div>
      <div>
        <h3
          style={{
            fontFamily: "var(--font-hanken), sans-serif",
            fontWeight: 700,
            fontSize: "0.9375rem",
            color: "var(--text)",
            marginBottom: "5px",
            letterSpacing: "-0.01em",
          }}
        >
          {svc.name}
        </h3>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.875rem",
            lineHeight: 1.6,
          }}
        >
          {svc.desc}
        </p>
      </div>
    </div>
  );
}
