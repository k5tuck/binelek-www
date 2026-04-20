import type { RoadmapEntry } from "@/lib/roadmap";

export const ROADMAP: RoadmapEntry[] = [
  {
    state: "shipped",
    product: "vigil",
    quarter: "Q4 2025",
    title: "Vigil v1 — live positions across every broker",
    blurb:
      "Read-only OAuth to Alpaca, IBKR, Bybit, Coinbase, and Schwab. One book of positions, refreshed in real time.",
  },
  {
    state: "shipped",
    product: "vigil",
    quarter: "Q4 2025",
    title: "Pulse — integrated broker-aggregated exposure feed",
    blurb:
      "Shipped with Vigil v1. Every customer gets Pulse automatically; no separate signup.",
  },
  {
    state: "shipped",
    product: "vigil",
    quarter: "Q1 2026",
    title: "Threshold alerts and limit enforcement",
    blurb:
      "User-defined rules for daily loss, drawdown, and leverage. Alert before the limit breaks.",
  },
  {
    state: "shipped",
    product: "platform",
    quarter: "Q1 2026",
    title: "Shared engine — one book of record across products",
    blurb:
      "Positions, exposures, and limits live in a single data model reused by every surface.",
  },
  {
    state: "in-progress",
    product: "vigil",
    quarter: "Q2 2026",
    title: "Greeks and factor exposure views",
    blurb:
      "Delta, Gamma, Theta, Vega across multi-leg options; factor tilts against common risk models.",
  },
  {
    state: "in-progress",
    product: "signal",
    quarter: "Q2 2026",
    title: "Signal alpha — research screens tied to your book",
    blurb:
      "First private alpha. Factor screens that read from the same positions feed Vigil uses.",
  },
  {
    state: "planned",
    product: "signal",
    quarter: "Q3 2026",
    title: "Signal beta",
    blurb:
      "Event-driven watchlists and walk-forward backtests on your own history.",
  },
  {
    state: "planned",
    product: "compliance",
    quarter: "Q3 2026",
    title: "Compliance — rule library and attestations",
    blurb:
      "Versioned firm-wide rule books, trade surveillance, and exportable audit packages.",
  },
  {
    state: "planned",
    product: "compliance",
    quarter: "Q4 2026",
    title: "Examiner-ready audit packages",
    blurb:
      "Evidence bundles generated from the same book of record, no spreadsheet archeology.",
  },
  {
    state: "planned",
    product: "treasury",
    quarter: "Q1 2027",
    title: "Treasury — cash laddering and counterparty risk",
    blurb:
      "Cash and short-duration ladders across custodians; counterparty and prime-broker exposure in one view.",
  },
  {
    state: "planned",
    product: "treasury",
    quarter: "Q2 2027",
    title: "Wire approval workflow",
    blurb: "Dual-control wires and policy-aware approvals for fund operations.",
  },
];
