import { ROADMAP as STATIC_ROADMAP } from "@/content/roadmap";
import type { ProductId } from "./products";

export type RoadmapState = "shipped" | "in-progress" | "planned";

export type RoadmapEntry = {
  state: RoadmapState;
  product: ProductId | "platform";
  quarter: string;
  title: string;
  blurb?: string;
};

export function getRoadmap(): RoadmapEntry[] {
  return STATIC_ROADMAP;
}

export function groupRoadmap(entries: RoadmapEntry[]): Record<
  RoadmapState,
  RoadmapEntry[]
> {
  const grouped: Record<RoadmapState, RoadmapEntry[]> = {
    shipped: [],
    "in-progress": [],
    planned: [],
  };
  for (const e of entries) grouped[e.state].push(e);
  return grouped;
}
