import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

type Props = {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  eyebrowTone?: "muted" | "gold";
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  sub,
  eyebrowTone = "gold",
  align = "left",
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  return (
    <header className={`max-w-[800px] ${alignCls}`}>
      <Eyebrow tone={eyebrowTone} className="mb-4 block">
        {eyebrow}
      </Eyebrow>
      <h2 className="h-section">{title}</h2>
      {sub ? (
        <p className="mt-4 max-w-[640px] text-[17px] leading-[1.55] text-subtle">
          {sub}
        </p>
      ) : null}
    </header>
  );
}
