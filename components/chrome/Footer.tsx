import Link from "next/link";
import { Container } from "./Container";
import { Wordmark } from "@/components/brand/Wordmark";
import { MIcon } from "@/components/icons/MIcon";
import { PRODUCTS } from "@/lib/products";

type FooterLink = { href: string; label: string; external?: boolean };

const PRODUCT_LINKS: FooterLink[] = PRODUCTS.map((p) =>
  p.site
    ? { href: p.site, label: p.name, external: true }
    : { href: p.href, label: p.name },
);

const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Products",
    links: PRODUCT_LINKS,
  },
  {
    heading: "Company",
    links: [
      { href: "/manifesto", label: "Manifesto" },
      { href: "/roadmap", label: "Roadmap" },
      { href: "/status", label: "Status" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/terms", label: "Terms" },
      { href: "/legal/disclaimer", label: "Disclaimer" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/80 mt-24 py-14 text-[12.5px] text-muted-foreground">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:justify-between md:gap-16">
          <div className="max-w-md">
            <Wordmark />
            <p className="mt-4 text-[13px] leading-relaxed text-subtle">
              Binelek Labs builds the risk infrastructure that powers Vigil and
              the products shipping on the same data engine.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-14">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h5 className="eyebrow text-cream mb-3">{col.heading}</h5>
                <ul className="flex flex-col gap-1.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-gold"
                        >
                          {l.label}
                          <MIcon
                            name="external"
                            size={10}
                            strokeWidth={2}
                          />
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-[13px] text-muted-foreground transition-colors hover:text-gold"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border/80 pt-6 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl text-[11px] leading-relaxed">
            &copy; 2026 Binelek Labs, Inc. Binelek products are information and
            analytics services. We do not provide investment advice, execute
            trades, or hold client funds. All broker connections use read-only
            OAuth. Past performance is not indicative of future results.
          </p>
          <p className="font-mono text-[11px] text-muted-foreground">
            Binelek Labs &middot; New York
          </p>
        </div>
      </Container>
    </footer>
  );
}
