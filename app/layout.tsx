import type { Metadata } from "next";
import { Hanken_Grotesk, Literata } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const literata = Literata({
  subsets: ["latin"],
  variable: "--font-literata",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Robert Vega Handyman Services | Merced's Most Trusted Handyman",
  description:
    "Robert Vega Handyman Services — 84 five-star reviews in Merced, CA. Drywall, painting, electrical, carpentry, fencing, mold removal & more. Latinx-owned, LGBTQ+-friendly. Mon–Sun 7am–8pm. Call (209) 756-6785.",
  keywords:
    "handyman merced ca, robert vega handyman, drywall merced, painting merced, electrical handyman, latinx owned merced, home repair merced california",
  openGraph: {
    title: "Robert Vega Handyman Services | 84 Five-Star Reviews",
    description:
      "Merced's most trusted handyman. 4.7★ / 84 reviews. Any project, any size. Mon–Sun 7am–8pm.",
    type: "website",
    images: [
      {
        url: "https://s3-media0.fl.yelpcdn.com/bphoto/ogU_K05DNa6atEumam3dwg/l.jpg",
        width: 800,
        height: 600,
        alt: "Robert Vega Handyman Services — work photo",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Robert Vega Handyman Services",
  description:
    "Latinx-owned, LGBTQ+-friendly handyman serving Merced CA. Drywall, painting, electrical, carpentry, fencing, mold removal, dump runs, and general home improvement.",
  telephone: "(209) 756-6785",
  areaServed: { "@type": "City", name: "Merced" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
      ],
      opens: "07:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "84",
    bestRating: "5",
    worstRating: "1",
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Robert%20Vega%20Handyman%20Services&query_place_id=ChIJ4-jlcQpDkYAR9zilvrfXGrs",
  paymentAccepted: "Cash, Credit Card",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${literata.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-hanken), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
