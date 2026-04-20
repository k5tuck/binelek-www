import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "@/components/marketing/Eyebrow";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Manifesto",
  description: "Why we build Binelek the way we do.",
  path: "/manifesto",
});

export default function ManifestoPage() {
  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <div className="max-w-[760px]">
          <Eyebrow tone="gold">Manifesto</Eyebrow>
          <h1 className="h-section mt-3">
            Risk shouldn&apos;t feel like a second job.
          </h1>

          <div className="mt-10 space-y-7 text-[17px] leading-[1.75] text-subtle">
            <p>
              Most trading desks carry the weight of risk in their head. A
              position here, a limit there, a spreadsheet that only one person
              can read, a chat thread that everyone pretends to be current on.
              When the market moves, the operator moves first; the software
              catches up a few minutes later.
            </p>
            <p>
              We think the weight belongs in the software. Binelek Labs exists
              to lift it off the people who actually carry the trade.
            </p>
            <p>
              We build one shared engine &mdash; positions, exposures, limits,
              cash &mdash; and we ship four calm, focused surfaces on top of it.
              Traders watch their book on Vigil. Analysts work ideas in Signal.
              Compliance officers assemble evidence without chasing emails.
              Treasurers see cash and counterparty risk in one view. One source
              of truth. Four jobs done well. That is the whole product.
            </p>
            <p>
              Our rules are short. Read-only, always &mdash; we never hold
              funds and we never place trades. Numbers over adjectives &mdash;
              institutional math, no translation layer. Quiet over loud &mdash;
              no emoji, no exclamation points, no &ldquo;AI says buy.&rdquo; A
              desk is not a toy.
            </p>
            <p>
              If we do this well, you stop losing sleep over risk. You open
              Vigil in the morning, it tells you what changed, and you get on
              with your day. That is the bar.
            </p>
          </div>

          <p className="mono mt-14 text-[12px] text-muted-foreground">
            &mdash; Binelek Labs
          </p>
        </div>
      </Container>
    </section>
  );
}
