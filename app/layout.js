import { Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-sinhala",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pavani-irushini.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "පවනි ඉරුෂිනි | Hiru Star Season 5 – SUPER LEAGUE ROUND",
  description:
    "නොවැම්බර් 14, 22, 28 සහ 29 Hiru TV හි Hiru Star Season 5 SUPER LEAGUE වටයේ පවනි ඉරුෂිනි. Hiru Star App එකෙන් ඔබේ වටිනා මනාපය ලබා දෙන්න.",
  openGraph: {
    title: "පවනි ඉරුෂිනි | Hiru Star Season 5 – SUPER LEAGUE ROUND",
    description:
      "නොවැම්බර් 14, 22, 28 සහ 29 – Hiru TV LIVE. Hiru Star App එකෙන් මනාපය ලබා දෙන්න!",
    images: ["/pawani-super-league.jpeg"],
    type: "website",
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
