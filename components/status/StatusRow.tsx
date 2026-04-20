import Link from "next/link";
import { StatusDot } from "./StatusDot";
import { STATE_LABELS, type ProductStatusEntry } from "@/lib/status";
import { getProduct } from "@/lib/products";

type Props = {
  entry: ProductStatusEntry;
  updatedAt: string;
};

export function StatusRow({ entry, updatedAt }: Props) {
  const product = getProduct(entry.id);
  return (
    <div
      id={entry.id}
      className="flex flex-col gap-3 border-b border-border/80 px-6 py-5 last:border-b-0 md:flex-row md:items-center md:justify-between md:px-8"
    >
      <div className="flex items-center gap-4">
        <StatusDot state={entry.state} size={10} />
        <div>
          <Link
            href={product.href}
            className="font-display text-[17px] font-bold tracking-[-0.01em] text-cream hover:text-gold"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-[13px] text-subtle">{entry.note}</p>
        </div>
      </div>
      <div className="flex items-center gap-6 md:gap-8">
        <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {STATE_LABELS[entry.state]}
        </span>
        <time
          className="mono text-[11px] text-muted-foreground"
          dateTime={updatedAt}
        >
          {formatTime(updatedAt)}
        </time>
      </div>
    </div>
  );
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().replace("T", " ").slice(0, 16) + " UTC";
}
