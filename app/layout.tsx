import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lighting Works — Artist Portfolio",
  description: "A collection of lighting works available for hire and concepts open for development.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}