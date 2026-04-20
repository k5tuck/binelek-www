import type { ReactNode } from "react";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { AuroraBackground } from "@/components/marketing/AuroraBackground";

export default function MarketingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <AuroraBackground />
      <Nav />
      <main className="relative z-[1]">{children}</main>
      <Footer />
    </div>
  );
}
