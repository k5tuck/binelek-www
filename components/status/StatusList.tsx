import { StatusRow } from "./StatusRow";
import { getStatus } from "@/lib/status";
import { PRODUCTS } from "@/lib/products";

export function StatusList() {
  const doc = getStatus();
  const ordered = PRODUCTS.map((p) =>
    doc.products.find((s) => s.id === p.id) ?? {
      id: p.id,
      state: "not-launched" as const,
      note: "Not launched",
    },
  );
  return (
    <div className="card-surface overflow-hidden rounded-[12px]">
      {ordered.map((entry) => (
        <StatusRow key={entry.id} entry={entry} updatedAt={doc.updatedAt} />
      ))}
    </div>
  );
}
