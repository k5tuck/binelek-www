import Link from "next/link";
import { cn } from "@/lib/cn";
import type { RoadmapEntry, RoadmapState } from "@/lib/roadmap";
import { PRODUCTS } from "@/lib/products";
import { DiamondBullet } from "@/components/marketing/DiamondBullet";

type Props = {
  entry: RoadmapEntry;
};

const DOT_TONE: Record<RoadmapState, string> = {
  shipped: "bg-profit",
  "in-progress": "bg-gold animate-pulse-live",
  planned: "bg-muted-foreground/60",
};

export function RoadmapRow({ entry }: Props) {
  const product = PRODUCTS.find((p) => p.id === entry.product);
  const productLabel = product?.name ?? "Platform";
  const productHref = product?.href ?? "/products";
  return (
    <div className="flex flex-col gap-2 border-b border-border/70 py-5 last:border-b-0 md:grid md:grid-cols-[120px_140px_1fr] md:items-start md:gap-6">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn("inline-block h-2.5 w-2.5 rounded-full", DOT_TONE[entry.state])}
        />
        <span className="mono text-[12px] tabular-nums text-muted-foreground">
          {entry.quarter}
        </span>
      </div>
      <Link
        href={productHref}
        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-white/[0.02] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-subtle transition-colors hover:text-gold"
      >
        {productLabel}
      </Link>
      <div>
        <p className="text-[15px] font-semibold text-cream">
          <DiamondBullet />
          {entry.title}
        </p>
        {entry.blurb ? (
          <p className="mt-1 text-[13px] leading-[1.55] text-subtle">
            {entry.blurb}
          </p>
        ) : null}
      </div>
    </div>
  );
}
