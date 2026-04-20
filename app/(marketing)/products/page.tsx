import { Container } from "@/components/chrome/Container";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { ProductGrid } from "@/components/marketing/ProductGrid";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Products",
  description:
    "The Binelek product family — four focused surfaces on a shared risk engine.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <SectionHeader
          eyebrow="The family"
          title="Four products. One engine."
          sub="Vigil is live today. Signal, Compliance, and Treasury ship on the same shared book of record — no reconciliation between surfaces, no duplicated feeds."
        />
        <ProductGrid />
      </Container>
    </section>
  );
}
