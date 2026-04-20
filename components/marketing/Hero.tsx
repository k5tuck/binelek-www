import Link from "next/link";
import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "./Eyebrow";
import { MIcon } from "@/components/icons/MIcon";
import { PulseDot } from "@/components/brand/PulseDot";
import { getProduct } from "@/lib/products";

const vigil = getProduct("vigil");

export function Hero() {
  return (
    <section className="relative pt-20 pb-24 md:pt-28 md:pb-32">
      <Container>
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1.5">
          <PulseDot tone="gold" size={6} />
          <Eyebrow tone="gold" className="text-[10.5px] tracking-[0.2em]">
            Binelek Labs &middot; Risk, handled. So you can breathe.
          </Eyebrow>
        </div>

        <h1 className="h-hero mt-7 max-w-[920px]">
          We build the risk infrastructure so you stop{" "}
          <span
            className="text-gold"
            style={{ fontStyle: "italic", fontWeight: 400 }}
          >
            losing sleep
          </span>{" "}
          over it.
        </h1>

        <p className="mt-6 max-w-[640px] text-[19px] leading-[1.55] text-subtle">
          One book, one model, one calm dashboard for every trader, PM, and
          compliance officer on the desk.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {vigil.site ? (
            <a
              href={vigil.site}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Visit Vigil <MIcon name="external" size={12} strokeWidth={2} />
            </a>
          ) : (
            <Link href={vigil.href} className="btn-gold">
              Visit Vigil <MIcon name="arrow" size={14} strokeWidth={2} />
            </Link>
          )}
          <Link href="/roadmap" className="btn-ghost">
            See the roadmap <MIcon name="arrow" size={12} strokeWidth={2} />
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[12px] text-muted-foreground">
          {[
            "One engine",
            "Four products",
            "Read-only OAuth, always",
          ].map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <MIcon
                name="check"
                size={14}
                strokeWidth={2}
                className="text-profit"
              />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
