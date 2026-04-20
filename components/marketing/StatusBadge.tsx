import { cn } from "@/lib/cn";

type Props = {
  state: "live" | "beta" | "coming-soon" | "eta";
  label: string;
};

const BASE =
  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em]";

const STYLES: Record<Props["state"], string> = {
  live: "border-profit/30 bg-profit/10 text-profit",
  beta: "border-gold/30 bg-gold/10 text-gold",
  "coming-soon":
    "border-border bg-white/[0.02] text-muted-foreground",
  eta: "border-border bg-white/[0.02] text-muted-foreground",
};

export function StatusBadge({ state, label }: Props) {
  return (
    <span className={cn(BASE, STYLES[state])}>
      {state === "live" ? (
        <span
          aria-hidden="true"
          className="inline-block h-[6px] w-[6px] rounded-full bg-profit animate-pulse-live"
        />
      ) : null}
      {label}
    </span>
  );
}
