import { Container } from "@/components/chrome/Container";
import { Eyebrow } from "@/components/marketing/Eyebrow";
import { StatusList } from "@/components/status/StatusList";
import { StatusDot } from "@/components/status/StatusDot";
import { getStatus, getSummary } from "@/lib/status";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Status",
  description:
    "Per-product operational status for the Binelek family. Updated when the state changes.",
  path: "/status",
});

export default function StatusPage() {
  const doc = getStatus();
  const summary = getSummary();

  return (
    <section className="relative py-20 md:py-24">
      <Container>
        <Eyebrow tone="gold">Status</Eyebrow>
        <h1 className="h-section mt-3">How every product is running, right now.</h1>

        <div className="mt-10 flex flex-col gap-4 rounded-[12px] border border-border bg-surface2/40 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3">
            <StatusDot state={summary.state} size={14} />
            <div>
              <p className="font-display text-[20px] font-bold tracking-[-0.01em]">
                {summary.label}
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                Launched products: Vigil. Other products are pre-launch and
                listed for reference.
              </p>
            </div>
          </div>
          <time
            className="mono text-[12px] text-muted-foreground"
            dateTime={doc.updatedAt}
          >
            Updated {formatShort(doc.updatedAt)}
          </time>
        </div>

        <div className="mt-10">
          <Eyebrow tone="muted">Products</Eyebrow>
          <div className="mt-4">
            <StatusList />
          </div>
        </div>

        <div className="mt-12">
          <Eyebrow tone="muted">Recent incidents</Eyebrow>
          <div className="mt-4 card-surface px-6 py-8 text-center md:px-8">
            {doc.incidents.length === 0 ? (
              <p className="text-[14px] text-muted-foreground">
                No incidents reported in the last 90 days.
              </p>
            ) : (
              <ul className="flex flex-col gap-4 text-left">
                {doc.incidents.map((i) => (
                  <li key={i.id}>
                    <p className="font-display text-[17px] text-cream">{i.title}</p>
                    <p className="mt-1 text-[13px] text-subtle">{i.summary}</p>
                    <p className="mt-2 mono text-[11px] text-muted-foreground">
                      {formatShort(i.startedAt)}
                      {i.resolvedAt ? ` — resolved ${formatShort(i.resolvedAt)}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p className="mt-10 text-[12px] text-muted-foreground">
          Status is hand-curated today. We will migrate to a hosted status
          provider once incident volume warrants it.
        </p>
      </Container>
    </section>
  );
}

function formatShort(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().replace("T", " ").slice(0, 16) + " UTC";
}
