import type { ReactNode } from "react";
import { createElement, Fragment } from "react";

type IconNode = ReactNode;

const p = (d: string): IconNode =>
  createElement("path", { key: d, d });

const c = (cx: number, cy: number, r: number): IconNode =>
  createElement("circle", { key: `c-${cx}-${cy}-${r}`, cx, cy, r });

export const ICONS: Record<string, IconNode> = {
  check: p("M20 6L9 17l-5-5"),
  x: p("M18 6L6 18M6 6l12 12"),
  shield: p("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"),
  activity: p("M3 12h4l3-8 4 16 3-8h4"),
  eye: createElement(Fragment, { key: "eye" },
    p("M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"),
    c(12, 12, 3),
  ),
  link: createElement(Fragment, { key: "link" },
    p("M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"),
    p("M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"),
  ),
  alert: createElement(Fragment, { key: "alert" },
    c(12, 12, 10),
    p("M12 8v4m0 4h.01"),
  ),
  zap: p("M13 2L3 14h9l-1 8 10-12h-9l1-8z"),
  arrow: p("M5 12h14M12 5l7 7-7 7"),
  external: createElement(Fragment, { key: "external" },
    p("M7 17L17 7"),
    p("M9 7h8v8"),
  ),
  pulse: p("M3 12h3l2-6 4 12 2-6 2 3h5"),
  bars: createElement(Fragment, { key: "bars" },
    p("M5 21V11"),
    p("M10 21V7"),
    p("M15 21V4"),
    p("M20 21V14"),
  ),
  vault: createElement(Fragment, { key: "vault" },
    createElement("rect", { key: "r", x: 3, y: 5, width: 18, height: 14, rx: 2 }),
    c(12, 12, 3),
    p("M12 9v-1M12 16v-1M9 12h-1M16 12h-1"),
  ),
  trend: p("M22 7l-8.5 8.5-5-5L2 17"),
  globe: createElement(Fragment, { key: "globe" },
    c(12, 12, 10),
    p("M2 12h20"),
    p("M12 2a15.3 15.3 0 010 20"),
    p("M12 2a15.3 15.3 0 000 20"),
  ),
  lock: createElement(Fragment, { key: "lock" },
    createElement("rect", { key: "r", x: 3, y: 11, width: 18, height: 10, rx: 2 }),
    p("M7 11V7a5 5 0 0110 0v4"),
  ),
  layers: createElement(Fragment, { key: "layers" },
    p("M12 2l10 5-10 5-10-5 10-5z"),
    p("M2 17l10 5 10-5"),
    p("M2 12l10 5 10-5"),
  ),
};
