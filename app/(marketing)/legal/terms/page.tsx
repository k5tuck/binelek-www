import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "@/components/marketing/Eyebrow";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms",
  description: "Terms of service for the Binelek family of products.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <div className="max-w-[720px]">
          <Eyebrow tone="gold">Legal</Eyebrow>
          <h1 className="h-section mt-3">Terms of service.</h1>
          <p className="mt-6 text-[13px] text-muted-foreground">
            Last updated April 2026.
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.7] text-subtle">
            <p>
              These terms govern your use of the Binelek family of products,
              including Vigil. By creating an account or connecting a broker,
              you agree to them.
            </p>

            <h2 className="h3 mt-10 text-cream">What Binelek is</h2>
            <p>
              Binelek is an information and analytics service. We do not
              provide investment advice, execute trades, or custody funds. All
              broker connections use read-only OAuth; trading authority stays
              entirely with your broker and with you.
            </p>

            <h2 className="h3 mt-10 text-cream">Your responsibilities</h2>
            <p>
              You are responsible for the accuracy of the broker credentials
              you authorize, for the trading decisions you make, and for
              keeping your account credentials secure. Binelek&rsquo;s analytics
              are provided as-is; you remain responsible for verifying any
              number before you act on it.
            </p>

            <h2 className="h3 mt-10 text-cream">Fees and cancellation</h2>
            <p>
              Fees are billed on the cadence stated in your plan. You can
              cancel at any time from your account. Refunds, where required,
              follow your plan terms.
            </p>

            <h2 className="h3 mt-10 text-cream">Contact</h2>
            <p>
              Legal questions: <span className="text-cream">legal@binelek.com</span>.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
