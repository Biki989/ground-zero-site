import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "GROUND ZERO — Panjabari, Guwahati",
    template: "%s | GROUND ZERO",
  },
  description:
    "Ground Zero Gym & Fitness at Aarohan Complex, Panjabari Road, Guwahati. A dedicated training floor for strength & hypertrophy, fat loss, HIIT, and personal transformation.",
  openGraph: {
    title: "GROUND ZERO — Panjabari, Guwahati",
    description:
      "Ground Zero Gym & Fitness in Panjabari, Guwahati. Aarohan Complex, 1st Floor, Opposite SBI, Panjabari Road.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#09090b] text-[#f4f3ef] antialiased selection:bg-[#F5E614] selection:text-[#09090b]">
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
