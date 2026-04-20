import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "./Container";
import { MIcon } from "@/components/icons/MIcon";

const LINKS: { href: string; label: string }[] = [
  { href: "/products", label: "Products" },
  { href: "/products/vigil", label: "Vigil" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/manifesto", label: "Manifesto" },
  { href: "/status", label: "Status" },
];

export function Nav() {
  return (
    <header
      className="sticky top-0 z-40 border-b border-border/60 backdrop-blur"
      style={{ background: "rgba(10,12,15,0.92)" }}
    >
      <Container>
        <nav className="flex items-center justify-between py-5">
          <Wordmark />
          <div className="hidden md:flex items-center gap-8 text-[13.5px] text-subtle">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="transition-colors hover:text-cream"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/products/vigil" className="btn-gold">
              Try Vigil <MIcon name="arrow" size={14} strokeWidth={2} />
            </Link>
          </div>
        </nav>
      </Container>
    </header>
  );
}
