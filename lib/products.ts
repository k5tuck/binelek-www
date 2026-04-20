export type ProductId = "vigil" | "signal" | "compliance" | "treasury";

export type ProductStatus =
  | { state: "live"; label: string }
  | { state: "beta"; label: string }
  | { state: "coming-soon"; label: string }
  | { state: "eta"; label: string };

export type Product = {
  id: ProductId;
  name: string;
  buyer: string;
  tagline: string;
  blurb: string;
  href: string;
  site?: string;
  status: ProductStatus;
  features: string[];
  icon: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "vigil",
    name: "Vigil",
    buyer: "Multi-broker traders, small RIAs",
    tagline: "Every broker. One dashboard.",
    blurb:
      "The trader-facing cockpit. Aggregate positions across every broker, compute live risk, and get alerted before a limit breaks.",
    href: "/products/vigil",
    site: "https://vigil.binelek.io",
    status: { state: "live", label: "Live" },
    features: [
      "Pulse — integrated broker-aggregated exposure, shipped with v1",
      "Real-time VaR, CVaR, concentration, and Greeks",
      "Read-only OAuth to Alpaca, IBKR, Bybit, Coinbase, Schwab",
      "Threshold alerts before you blow through a limit",
      "Mobile-responsive dashboard built for a trading desk",
    ],
    icon: "layers",
  },
  {
    id: "signal",
    name: "Signal",
    buyer: "Vigil Pro users, fund analysts",
    tagline: "The research layer, grounded in your own book.",
    blurb:
      "Screens, factor tilts, and idea generation that read from the same positions feed Vigil uses. No third-party data mismatch.",
    href: "/products/signal",
    status: { state: "coming-soon", label: "Coming Soon" },
    features: [
      "Factor screens tied to your live book",
      "Event-driven watchlists",
      "Walk-forward backtests on your own history",
    ],
    icon: "bars",
  },
  {
    id: "compliance",
    name: "Compliance",
    buyer: "RIA Chief Compliance Officer",
    tagline: "Evidence, generated. Audits, painless.",
    blurb:
      "Continuous compliance for RIAs. Rule books, audit trails, and attestations that sit on the same book of record.",
    href: "/products/compliance",
    status: { state: "eta", label: "Q3 2026" },
    features: [
      "Firm-wide rule library with versioned attestations",
      "Trade surveillance against your policy set",
      "Exportable audit packages for examiners",
    ],
    icon: "shield",
  },
  {
    id: "treasury",
    name: "Treasury",
    buyer: "Family-office CFO, fund COO",
    tagline: "Cash and counterparty risk, in one view.",
    blurb:
      "Treasury tooling for family offices and fund ops. Cash laddering, counterparty exposure, and wire controls on the same engine.",
    href: "/products/treasury",
    status: { state: "eta", label: "Q1 2027" },
    features: [
      "Cash and short-duration ladders across custodians",
      "Counterparty and prime-broker exposure",
      "Wire approval workflow with dual controls",
    ],
    icon: "vault",
  },
];

export function getProduct(id: ProductId): Product {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product: ${id}`);
  return p;
}
