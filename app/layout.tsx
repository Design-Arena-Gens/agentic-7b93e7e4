import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "India Accounting Laws - Comprehensive Guide",
  description: "Complete guide to Indian accounting laws, standards, and regulations",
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
