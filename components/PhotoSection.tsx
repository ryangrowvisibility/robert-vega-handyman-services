import Image from "next/image";

const photos = [
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/VOOoCX6duJoavwe8HTRmiA/l.jpg", alt: "Drywall installation by Robert Vega" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/pqZ5_d1J8oH8XsLZMdyIRw/l.jpg", alt: "Wall repair work Merced CA" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/mTu5158AtPMwKaF1kaOmhQ/l.jpg", alt: "Carpentry project by Robert Vega" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/9kOVkyz51PD-A8HtSpy4CA/l.jpg", alt: "Home improvement work Merced" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/rfkQ3LBo1jfUOOAoVRNdg/l.jpg", alt: "Handyman services by Robert Vega" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/Cqq4Jli6ahhQKt3N8MvG6g/l.jpg", alt: "Fencing installation Merced CA" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/LXynaMY0xlMxgjDBazsuQg/l.jpg", alt: "General home repair by Robert Vega" },
];

export default function PhotoSection() {
  return (
    <section
      id="work"
      style={{ background: "var(--surface)", padding: "96px 24px" }}
      aria-labelledby="work-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "48px" }}>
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
            Work Gallery
          </p>
          <h2
            id="work-heading"
            style={{
              fontFamily: "var(--font-hanken), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
              lineHeight: 1.1,
            }}
          >
            Results You Can See
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "auto auto",
            gap: "10px",
          }}
        >
          {/* First photo spans 2 cols and 2 rows */}
          <div
            style={{
              position: "relative",
              gridColumn: "span 2",
              gridRow: "span 2",
              aspectRatio: "1",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <Image
              src={photos[0].src}
              alt={photos[0].alt}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
          {photos.slice(1).map((p, i) => (
            <div
              key={i}
              style={{
                position: "relative",
                aspectRatio: "1",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="lazy"
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
