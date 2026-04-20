import { ProductPlaceholder } from "@/components/marketing/ProductPlaceholder";
import { getProduct } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

const product = getProduct("compliance");

export const metadata = buildMetadata({
  title: product.name,
  description: product.blurb,
  path: product.href,
});

export default function CompliancePage() {
  return <ProductPlaceholder product={product} />;
}
