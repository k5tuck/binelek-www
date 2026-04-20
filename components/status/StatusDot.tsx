import { cn } from "@/lib/cn";
import type { StatusState } from "@/lib/status";

type Props = {
  state: StatusState;
  size?: number;
  className?: string;
};

const TONE: Record<StatusState, string> = {
  operational: "bg-profit",
  degraded: "bg-gold",
  "partial-outage": "bg-warning",
  "major-outage": "bg-loss",
  maintenance: "bg-muted-foreground",
  "not-launched": "bg-muted-foreground/60",
};

export function StatusDot({ state, size = 10, className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block rounded-full", TONE[state], className)}
      style={{ width: size, height: size }}
    />
  );
}
