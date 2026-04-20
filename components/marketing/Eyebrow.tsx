import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  tone?: "muted" | "gold";
  className?: string;
};

export function Eyebrow({ children, tone = "muted", className }: Props) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "gold" && "eyebrow-gold",
        className,
      )}
    >
      {children}
    </span>
  );
}
