import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muze Lead Generation",
  description: "Automatic message reply system for lead generation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
