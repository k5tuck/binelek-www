import Link from "next/link";
import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "./Eyebrow";
import { SectionHeader } from "./SectionHeader";
import { FeatureList } from "./FeatureList";
import { StatusBadge } from "./StatusBadge";
import { MIcon } from "@/components/icons/MIcon";
import type { Product } from "@/lib/products";

type Props = {
  product: Product;
};

export function ProductPlaceholder({ product }: Props) {
  return (
    <>
      <section className="relative pt-16 pb-14 md:pt-24 md:pb-16">
        <Container>
          <Eyebrow tone="gold">
            {product.name} &middot; {product.status.label}
          </Eyebrow>
          <h1 className="h-hero mt-4" style={{ fontSize: "clamp(40px, 5.5vw, 64px)" }}>
            {product.name}.
            <br />
            <span
              className="text-gold"
              style={{ fontStyle: "italic", fontWeight: 400 }}
            >
              {product.tagline}
            </span>
          </h1>
          <p className="mt-6 max-w-[620px] text-[18px] leading-[1.55] text-subtle">
            {product.blurb}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StatusBadge state={product.status.state} label={product.status.label} />
            <span className="text-[12px] text-muted-foreground">
              Built for {product.buyer.toLowerCase()}.
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/roadmap" className="btn-gold">
              See the roadmap <MIcon name="arrow" size={14} strokeWidth={2} />
            </Link>
            <Link href={`/status#${product.id}`} className="btn-ghost">
              Status <MIcon name="arrow" size={12} strokeWidth={2} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="relative py-14 md:py-18">
        <Container>
          <SectionHeader
            eyebrow="Early scope"
            title="What it will do."
            sub={`Early scope for ${product.name}. The shared engine is already live; these are the surfaces we're building on top of it.`}
          />
          <div className="mt-10 card-surface p-7">
            <FeatureList items={product.features} />
          </div>
        </Container>
      </section>
    </>
  );
}
