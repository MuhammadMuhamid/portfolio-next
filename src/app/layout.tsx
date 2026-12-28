import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";

const inter = Inter({ variable: "--ff-inter", subsets: ["latin"] });
const display = Inter_Tight({ variable: "--ff-display", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const serif = Instrument_Serif({ variable: "--ff-serif", subsets: ["latin"], weight: "400", style: ["italic", "normal"] });
const mono = JetBrains_Mono({ variable: "--ff-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Muhammad Muhamid · Full-stack engineer",
  description:
    "Full-stack engineer in Karachi building trading platforms, Solana products, crypto dashboards and business software with Next.js, TypeScript, Node.js and PostgreSQL.",
  metadataBase: new URL("https://muhammadmuhamid.netlify.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muhammad Muhamid · Full-stack engineer",
    description: "Trading platforms, Solana products, crypto dashboards and business software.",
    type: "website",
    url: "/",
    siteName: "Muhammad Muhamid",
    images: [{ url: "/og/default.jpg", width: 1200, height: 627, alt: "Muhammad Muhamid, full-stack engineer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${serif.variable} ${mono.variable} antialiased`}>
      <body className="grain min-h-screen">
        <SmoothScroll />
        <Cursor />
        <Nav />
        {children}
      </body>
    </html>
  );
}
