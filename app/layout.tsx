import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bavithran Sivanesan — Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer building scalable web platforms, SaaS products, and AI systems with React.js, Next.js, TypeScript, Java, Spring Boot, PostgreSQL, and AWS.",
  authors: [{ name: "Bavithran Sivanesan" }],
  openGraph: {
    title: "Bavithran Sivanesan — Full-Stack Software Engineer",
    description: "Building scalable SaaS platforms, Java backends, and AI-powered products.",
  },
  other: {
    "google-adsense-account": "ca-pub-5370239646628306",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
