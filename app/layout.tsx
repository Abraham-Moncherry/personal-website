import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import "./portfolio.css";
import { SectionTimeTracker } from "@/components/analytics/section-time-tracker";

export const metadata: Metadata = {
  title: "Abraham Moncherry — Software Engineer",
  description:
    "Abraham Moncherry’s software projects, experience and writing, from voice AI to chess coaching.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={
          GeistSans.variable + " " + GeistMono.variable + " antialiased"
        }
      >
        <SectionTimeTracker />
        {children}
      </body>
    </html>
  );
}
