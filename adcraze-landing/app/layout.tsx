import type { Metadata } from "next";
import { Manrope, Fira_Code } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adcraze | Performance-Driven Digital Advertising Agency",
  description:
    "Adcraze delivers performance-based advertising that scales revenue without wasted spend. Partner with a transparent growth team that only wins when you win.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${firaCode.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
