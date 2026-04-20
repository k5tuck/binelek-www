import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "@/components/marketing/Eyebrow";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description: "Regulatory and risk disclaimer for the Binelek product family.",
  path: "/legal/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <div className="max-w-[720px]">
          <Eyebrow tone="gold">Legal</Eyebrow>
          <h1 className="h-section mt-3">Disclaimer.</h1>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.7] text-subtle">
            <p>
              Binelek products are information and analytics services. We do
              not provide investment advice, execute trades, or hold client
              funds. All broker connections use read-only OAuth.
            </p>
            <p>
              Risk figures are derived from the data your connected brokers
              expose. They should be treated as analytics, not as a substitute
              for your own judgment or for the position of record at your
              broker.
            </p>
            <p>
              Past performance is not indicative of future results. Nothing on
              this site or in any Binelek product constitutes a recommendation
              to buy, sell, or hold any security, asset, or instrument.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
