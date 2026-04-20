import Link from "next/link";
import { Container } from "@/components/chrome/Container";
import { SectionHeader } from "./SectionHeader";
import { MIcon } from "@/components/icons/MIcon";

export function ManifestoSection() {
  return (
    <section className="relative py-24 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Why Binelek"
          title="Risk shouldn't feel like a second job."
          sub="Most desks carry the weight of risk in their head: a position here, a limit there, a spreadsheet that only one person can read. We think the weight belongs in the software."
        />
        <div className="mt-10 max-w-[720px] text-[17px] leading-[1.7] text-subtle">
          <p>
            Binelek Labs builds one shared engine &mdash; positions, exposures,
            limits, cash &mdash; and ships four calm, focused surfaces on top of
            it. Traders watch their book on Vigil. Analysts work ideas in
            Signal. Compliance officers assemble evidence without chasing
            emails. Treasurers see cash and counterparty risk in one place.
          </p>
          <p className="mt-5">
            One source of truth, four jobs done well. That is the whole
            product.
          </p>
        </div>
        <div className="mt-8">
          <Link
            href="/manifesto"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold transition-colors hover:text-cream"
          >
            Read the full manifesto <MIcon name="arrow" size={12} strokeWidth={2} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
