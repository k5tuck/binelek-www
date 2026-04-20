import statusData from "@/content/status.json";
import { PRODUCTS, type ProductId } from "./products";

export type StatusState =
  | "operational"
  | "degraded"
  | "partial-outage"
  | "major-outage"
  | "maintenance"
  | "not-launched";

export type ProductStatusEntry = {
  id: ProductId;
  state: StatusState;
  note: string;
};

export type Incident = {
  id: string;
  product: ProductId | "platform";
  title: string;
  state: "resolved" | "investigating" | "monitoring";
  startedAt: string;
  resolvedAt?: string;
  summary: string;
};

export type StatusDoc = {
  updatedAt: string;
  products: ProductStatusEntry[];
  incidents: Incident[];
};

export const STATE_LABELS: Record<StatusState, string> = {
  operational: "Operational",
  degraded: "Degraded performance",
  "partial-outage": "Partial outage",
  "major-outage": "Major outage",
  maintenance: "Under maintenance",
  "not-launched": "Not launched",
};

export function getStatus(): StatusDoc {
  return statusData as StatusDoc;
}

export function getProductStatus(id: ProductId): ProductStatusEntry {
  const entry = getStatus().products.find((p) => p.id === id);
  if (entry) return entry;
  return { id, state: "not-launched", note: "Not launched" };
}

export function getSummary(): {
  state: StatusState;
  label: string;
} {
  const doc = getStatus();
  const launched = PRODUCTS.map((p) => doc.products.find((s) => s.id === p.id))
    .filter((s): s is ProductStatusEntry => !!s && s.state !== "not-launched");
  if (launched.length === 0) {
    return { state: "operational", label: "All systems operational" };
  }
  const order: StatusState[] = [
    "major-outage",
    "partial-outage",
    "degraded",
    "maintenance",
    "operational",
  ];
  const worst = order.find((o) => launched.some((l) => l.state === o));
  if (!worst || worst === "operational") {
    return { state: "operational", label: "All systems operational" };
  }
  return { state: worst, label: STATE_LABELS[worst] };
}
