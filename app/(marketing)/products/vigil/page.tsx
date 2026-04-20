import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "@/components/marketing/Eyebrow";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { MIcon } from "@/components/icons/MIcon";
import { StatusBadge } from "@/components/marketing/StatusBadge";
import { FeatureList } from "@/components/marketing/FeatureList";
import { getProduct } from "@/lib/products";
import { getProductStatus, STATE_LABELS } from "@/lib/status";
import { buildMetadata } from "@/lib/seo";
import { StatusDot } from "@/components/status/StatusDot";

const product = getProduct("vigil");

export const metadata = buildMetadata({
  title: product.name,
  description: product.blurb,
  path: product.href,
});

const DIFFERENTIATORS: {
  icon: string;
  title: string;
  body: string;
}[] = [
  {
    icon: "layers",
    title: "Your whole book, in one place",
    body:
      "Positions from Alpaca, IBKR, Bybit, Coinbase, and Schwab — reconciled into a single, live view. Read-only, always.",
  },
  {
    icon: "activity",
    title: "Risk you actually trust",
    body:
      "Real-time VaR, CVaR, concentration, correlation, and Greeks. Institutional math, no translation layer.",
  },
  {
    icon: "alert",
    title: "Alerts before the limit",
    body:
      "Threshold alerts fire as you approach your daily-loss, drawdown, and leverage limits — not after.",
  },
  {
    icon: "pulse",
    title: "Pulse, built in",
    body:
      "Pulse is the broker-aggregated exposure feed that powers Vigil. Ships with every Vigil plan; nothing extra to set up.",
  },
  {
    icon: "eye",
    title: "The operator's view",
    body:
      "A dealing-room cockpit designed to be left open all day. Dense where it should be, quiet where it should be.",
  },
  {
    icon: "lock",
    title: "Read-only, on purpose",
    body:
      "Vigil never holds funds and never places trades. Connections are scoped to read-only OAuth. That's the point.",
  },
];

export default function VigilPage() {
  const status = getProductStatus(product.id);
  return (
    <>
      <section className="relative pt-16 pb-14 md:pt-24 md:pb-16">
        <Container>
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <Eyebrow tone="gold">Vigil &middot; Live today</Eyebrow>
              <div className="mt-4 flex items-center gap-5">
                <Image
                  src="/logo.svg"
                  alt=""
                  width={52}
                  height={52}
                  priority
                />
                <h1 className="h-hero" style={{ fontSize: "clamp(40px, 5.5vw, 64px)" }}>
                  Every broker.
                  <br />
                  One dashboard.
                </h1>
              </div>
              <p className="mt-6 max-w-[620px] text-[18px] leading-[1.55] text-subtle">
                Vigil aggregates your positions across every broker in real
                time and gives you the same risk intelligence institutional
                desks have had for decades &mdash; built for the operators who
                actually carry the trade.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                {product.site ? (
                  <a
                    href={product.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    Visit Vigil{" "}
                    <MIcon name="external" size={12} strokeWidth={2} />
                  </a>
                ) : null}
                <Link href="/status#vigil" className="btn-ghost">
                  See live status{" "}
                  <MIcon name="arrow" size={12} strokeWidth={2} />
                </Link>
                <Link href="/roadmap" className="btn-ghost">
                  Vigil roadmap{" "}
                  <MIcon name="arrow" size={12} strokeWidth={2} />
                </Link>
              </div>
            </div>

            <aside className="card-surface relative overflow-hidden p-6 md:w-[320px]">
              <Eyebrow tone="muted">At a glance</Eyebrow>
              <dl className="mt-4 grid grid-cols-1 gap-4 text-[13px]">
                <div>
                  <dt className="text-muted-foreground">Buyer</dt>
                  <dd className="mt-1 text-cream">{product.buyer}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="mt-1 flex items-center gap-2">
                    <StatusBadge state="live" label="Live" />
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Operational</dt>
                  <dd className="mt-1 flex items-center gap-2 text-cream">
                    <StatusDot state={status.state} size={8} />
                    {STATE_LABELS[status.state]}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      <section className="relative py-14 md:py-20">
        <Container>
          <SectionHeader
            eyebrow="What makes Vigil different"
            title="Built for the operators who carry the trade."
            sub="Vigil is not a ticker feed and it is not a broker portal. It is a calm, dense, read-only risk surface designed to live on your second monitor."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((d) => (
              <article
                key={d.title}
                className="card-surface p-6"
              >
                <div
                  className="mb-5 flex h-10 w-10 items-center justify-center rounded-md border border-gold/25 text-gold"
                  style={{ background: "hsla(43,55%,54%,0.08)" }}
                >
                  <MIcon name={d.icon} size={18} strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-[18px] font-bold tracking-[-0.01em]">
                  {d.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-subtle">
                  {d.body}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative py-14 md:py-20">
        <Container>
          <SectionHeader
            eyebrow="Everything in v1"
            title="What ships with Vigil."
            sub="Pulse is not a separate product or a separate bill — it ships with Vigil and powers the rest of the family."
          />
          <div className="mt-10 card-surface p-7">
            <FeatureList items={product.features} />
          </div>
        </Container>
      </section>

      {product.site ? (
        <section className="relative py-14 md:py-20">
          <Container>
            <div className="card-surface relative overflow-hidden p-10 md:p-14">
              <Eyebrow tone="gold">Vigil &middot; Full story</Eyebrow>
              <h2 className="h-section mt-3 max-w-[700px]">
                The full story lives at vigil.binelek.io.
              </h2>
              <p className="mt-5 max-w-[620px] text-[16px] leading-[1.6] text-subtle">
                Vigil has its own site with pricing, the live dashboard tour,
                and sign-up. Head there when you are ready to connect a broker.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={product.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Visit Vigil{" "}
                  <MIcon name="external" size={12} strokeWidth={2} />
                </a>
                <Link href="/roadmap" className="btn-ghost">
                  Vigil roadmap{" "}
                  <MIcon name="arrow" size={12} strokeWidth={2} />
                </Link>
              </div>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
