import { Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-sinhala",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pavani-irushini.vercel.app";

const TITLE = "පවනි ඉරුෂිනි | Hiru Star Season 5 – SUPER 24";
const OG_DESCRIPTION =
  "අද (දෙසැම්බර් 19) සෙනසුරාදා රාත්‍රී 7.30 Hiru TV – LIVE. Hiru Star App එකෙන් පවනිට ඔබේ වටිනා මනාපය ලබා දෙන්න!";
const OG_IMAGE = {
  url: "/pawani-super24.jpeg",
  width: 1145,
  height: 1374,
  alt: "පවනි ඉරුෂිනි – Hiru Star Season 5 SUPER 24",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description:
    "දෙසැම්බර් 19 සෙනසුරාදා රාත්‍රී 7.30 ට Hiru TV හි Hiru Star Season 5 SUPER 24 වටයේ පවනි ඉරුෂිනි. Hiru Star App එකෙන් ඔබේ වටිනා මනාපය ලබා දෙන්න.",
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
    type: "website",
    locale: "si_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport = {
  themeColor: "#0b0703",
};

export default function RootLayout({ children }) {
  return (
    <html lang="si" className={sinhala.variable}>
      <body>{children}</body>
    </html>
  );
}
