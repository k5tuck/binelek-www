import { RoadmapRow } from "./RoadmapRow";
import { groupRoadmap, type RoadmapEntry, type RoadmapState } from "@/lib/roadmap";
import { Eyebrow } from "@/components/marketing/Eyebrow";

type Props = {
  entries: RoadmapEntry[];
};

const SECTION_LABEL: Record<RoadmapState, string> = {
  shipped: "Shipped",
  "in-progress": "In Progress",
  planned: "Planned",
};

export function RoadmapTimeline({ entries }: Props) {
  const grouped = groupRoadmap(entries);
  const order: RoadmapState[] = ["shipped", "in-progress", "planned"];
  return (
    <div className="mt-12 flex flex-col gap-14">
      {order.map((state) => {
        const items = grouped[state];
        if (items.length === 0) return null;
        return (
          <section key={state}>
            <Eyebrow tone="gold">{SECTION_LABEL[state]}</Eyebrow>
            <div className="mt-4 card-surface px-6 md:px-8">
              {items.map((e) => (
                <RoadmapRow key={`${state}-${e.product}-${e.title}`} entry={e} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
