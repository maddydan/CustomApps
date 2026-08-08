import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Willow & Mind Therapy",
    template: "%s | Willow & Mind Therapy",
  },
  description:
    "Compassionate individual and couples therapy with Maya Bennett, LMFT.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
