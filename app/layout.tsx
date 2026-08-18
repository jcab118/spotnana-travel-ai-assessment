import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spotnana Travel AI Assistant",
  description: "A lightweight AI-integrated travel assistant built with Next.js, React, and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}