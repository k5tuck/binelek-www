import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "./Container";
import { MIcon } from "@/components/icons/MIcon";
import { getProduct } from "@/lib/products";

const LINKS: { href: string; label: string }[] = [
  { href: "/products", label: "Products" },
  { href: "/products/vigil", label: "Vigil" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/manifesto", label: "Manifesto" },
  { href: "/status", label: "Status" },
];

const vigil = getProduct("vigil");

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
            {vigil.site ? (
              <a
                href={vigil.site}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Visit Vigil{" "}
                <MIcon name="external" size={12} strokeWidth={2} />
              </a>
            ) : (
              <Link href={vigil.href} className="btn-gold">
                Visit Vigil <MIcon name="arrow" size={14} strokeWidth={2} />
              </Link>
            )}
          </div>
        </nav>
      </Container>
    </header>
  );
}
