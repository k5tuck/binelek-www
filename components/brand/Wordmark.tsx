import Link from "next/link";

type Props = {
  size?: "sm" | "md";
  href?: string;
  withTagline?: boolean;
};

export function Wordmark({ size = "md", href = "/", withTagline = false }: Props) {
  const textSize = size === "sm" ? "text-lg" : "text-xl";
  const content = (
    <span className="inline-flex items-baseline gap-2">
      <span
        className={`font-display font-extrabold tracking-[-0.02em] text-gold ${textSize}`}
      >
        Binelek
      </span>
      {withTagline ? (
        <span className="eyebrow text-muted-foreground">Labs</span>
      ) : null}
    </span>
  );
  if (!href) return content;
  return (
    <Link href={href} className="inline-flex items-center gap-2">
      {content}
    </Link>
  );
}
