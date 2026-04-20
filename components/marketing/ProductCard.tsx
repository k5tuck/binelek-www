import Link from "next/link";
import type { Product } from "@/lib/products";
import { StatusBadge } from "./StatusBadge";
import { MIcon } from "@/components/icons/MIcon";
import { cn } from "@/lib/cn";

type Props = {
  product: Product;
  emphasizeLive?: boolean;
};

export function ProductCard({ product, emphasizeLive = true }: Props) {
  const isLive = product.status.state === "live";
  const showGoldHairline = isLive && emphasizeLive;
  return (
    <article
      className={cn(
        "relative flex flex-col card-surface p-7 transition-colors",
        showGoldHairline && "card-gold-top overflow-visible",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-md border border-gold/25 text-gold"
          style={{ background: "hsla(43,55%,54%,0.08)" }}
        >
          <MIcon name={product.icon} size={18} strokeWidth={1.75} />
        </div>
        <StatusBadge state={product.status.state} label={product.status.label} />
      </div>

      <h3 className="h3 mt-5 font-display text-[22px] font-bold tracking-[-0.01em]">
        {product.name}
      </h3>
      <p className="mt-1 text-[12px] text-muted-foreground">{product.buyer}</p>

      <p className="mt-4 text-[14px] leading-[1.55] text-subtle">
        {product.blurb}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
        <Link
          href={product.href}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cream transition-colors hover:text-gold"
        >
          Learn more <MIcon name="arrow" size={12} strokeWidth={2} />
        </Link>
        <div className="flex items-center gap-5">
          {product.site ? (
            <a
              href={product.site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold transition-colors hover:text-cream"
            >
              Visit {product.name}{" "}
              <MIcon name="external" size={10} strokeWidth={2} />
            </a>
          ) : null}
          <Link
            href={`/status#${product.id}`}
            className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground transition-colors hover:text-gold"
          >
            Status <MIcon name="arrow" size={10} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </article>
  );
}
