import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Verify deployment pipeline functionality

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Prioritization Framework",
  description: "A framework for prioritizing AI initiatives based on impact and effort.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
