import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "@/components/marketing/Eyebrow";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy",
  description: "How Binelek Labs handles your data.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <div className="max-w-[720px]">
          <Eyebrow tone="gold">Legal</Eyebrow>
          <h1 className="h-section mt-3">Privacy.</h1>
          <p className="mt-6 text-[13px] text-muted-foreground">
            Last updated April 2026.
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.7] text-subtle">
            <p>
              Binelek Labs, Inc. (&ldquo;Binelek&rdquo;) operates the Binelek
              family of products, including Vigil. We take your data seriously
              because it is, by design, the most sensitive data on your desk.
            </p>

            <h2 className="h3 mt-10 text-cream">What we collect</h2>
            <p>
              We collect the information needed to operate your account
              (email, name, firm) and the position and order data you authorize
              us to read from your connected brokers. All broker connections
              use read-only OAuth; we never obtain trading authority and we
              never hold client funds.
            </p>

            <h2 className="h3 mt-10 text-cream">How we use it</h2>
            <p>
              Position and order data is used exclusively to provide the
              product you signed up for &mdash; aggregation, risk, alerts,
              compliance evidence. We do not sell it, we do not share it with
              advertisers, and we do not use it to train third-party models.
            </p>

            <h2 className="h3 mt-10 text-cream">Retention and deletion</h2>
            <p>
              You can disconnect any broker at any time; stored position
              history is deleted within 30 days of account closure. Audit
              artifacts retained for regulatory purposes are retained for the
              period your governing regulation requires.
            </p>

            <h2 className="h3 mt-10 text-cream">Contact</h2>
            <p>
              Privacy questions: <span className="text-cream">privacy@binelek.com</span>.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
