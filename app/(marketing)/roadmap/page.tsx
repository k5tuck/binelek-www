import { Container } from "@/components/chrome/Container";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { RoadmapTimeline } from "@/components/roadmap/RoadmapTimeline";
import { getRoadmap } from "@/lib/roadmap";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Roadmap",
  description: "What's shipped on Binelek, what's in progress, and what's next.",
  path: "/roadmap",
});

export default function RoadmapPage() {
  const entries = getRoadmap();
  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <SectionHeader
          eyebrow="Roadmap"
          title="What's shipped. What's next."
          sub="Every feature lands on the same shared engine, in a predictable quarter. We do not pre-announce features we aren't actively building."
        />
        <RoadmapTimeline entries={entries} />
      </Container>
    </section>
  );
}
