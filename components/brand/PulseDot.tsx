import { cn } from "@/lib/cn";

type Props = {
  tone?: "profit" | "gold" | "muted" | "loss" | "warning";
  size?: number;
  className?: string;
  pulse?: boolean;
};

const TONE_BG: Record<NonNullable<Props["tone"]>, string> = {
  profit: "bg-profit",
  gold: "bg-gold",
  muted: "bg-muted-foreground",
  loss: "bg-loss",
  warning: "bg-warning",
};

export function PulseDot({
  tone = "profit",
  size = 8,
  className,
  pulse = true,
}: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block rounded-full",
        TONE_BG[tone],
        pulse && "animate-pulse-live",
        className,
      )}
      style={{ width: size, height: size }}
    />
  );
}
