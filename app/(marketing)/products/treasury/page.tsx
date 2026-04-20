import { ProductPlaceholder } from "@/components/marketing/ProductPlaceholder";
import { getProduct } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

const product = getProduct("treasury");

export const metadata = buildMetadata({
  title: product.name,
  description: product.blurb,
  path: product.href,
});

export default function TreasuryPage() {
  return <ProductPlaceholder product={product} />;
}
