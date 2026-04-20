import Link from "next/link";
import { Container } from "@/components/chrome/Container";
import { Hero } from "@/components/marketing/Hero";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { ProductGrid } from "@/components/marketing/ProductGrid";
import { ManifestoSection } from "@/components/marketing/ManifestoSection";
import { MIcon } from "@/components/icons/MIcon";
import { FeatureList } from "@/components/marketing/FeatureList";
import { buildMetadata } from "@/lib/seo";
import { getProduct } from "@/lib/products";

const vigil = getProduct("vigil");

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="relative py-20 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="The family"
            title="Four products. One engine."
            sub="Each product is shaped for a different job on the desk. They all share the same positions, limits, and policy layer — so the numbers always match."
          />
          <ProductGrid />
        </Container>
      </section>

      <section className="relative py-20 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="The engine"
            title="Aggregated once. Ecosystem created."
            sub="We aggregate your book once — positions, exposures, limits, cash — and every Binelek surface reads from the same record. No spreadsheets in between, no reconciliation drift."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="card-surface p-7">
              <div
                className="mb-5 flex h-10 w-10 items-center justify-center rounded-md border border-gold/25 text-gold"
                style={{ background: "hsla(43,55%,54%,0.08)" }}
              >
                <MIcon name="link" size={18} strokeWidth={1.75} />
              </div>
              <h3 className="h3 font-display text-[20px]">Read-only OAuth</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-subtle">
                Broker connections are read-only. Binelek never holds funds,
                never places trades. The engine observes and reports.
              </p>
            </div>
            <div className="card-surface p-7">
              <div
                className="mb-5 flex h-10 w-10 items-center justify-center rounded-md border border-gold/25 text-gold"
                style={{ background: "hsla(43,55%,54%,0.08)" }}
              >
                <MIcon name="layers" size={18} strokeWidth={1.75} />
              </div>
              <h3 className="h3 font-display text-[20px]">One book of record</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-subtle">
                Positions, exposures, limits, and cash live in one data model.
                Every product reads from it; nothing is copied out to a second
                system.
              </p>
            </div>
          </div>
          <div className="mt-10 card-surface p-7">
            <h3 className="h3 font-display text-[20px]">What the engine feeds</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <FeatureList
                items={[
                  "Vigil — live positions and risk",
                  "Signal — research tied to your book",
                ]}
              />
              <FeatureList
                items={[
                  "Compliance — evidence and attestations",
                  "Treasury — cash and counterparty exposure",
                ]}
              />
            </div>
          </div>
        </Container>
      </section>

      <ManifestoSection />

      <section className="relative py-20 md:py-24">
        <Container>
          <SectionHeader
            eyebrow="What's next"
            title="What's shipped. What's next."
            sub="The roadmap is open. Every feature lands on the same engine, in a predictable quarter, with no surprises."
          />
          <div className="mt-10 flex flex-wrap gap-4">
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
            ) : null}
            <Link href="/roadmap" className="btn-ghost">
              Read the roadmap{" "}
              <MIcon name="arrow" size={12} strokeWidth={2} />
            </Link>
            <Link href="/status" className="btn-ghost">
              See live status{" "}
              <MIcon name="arrow" size={12} strokeWidth={2} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
