import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleAlert, ClipboardCopy, Copy, Inbox, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { usePersistentState } from "@/hooks/use-persistent-state";
import {
  DESIGN_TOKENS,
  SAMPLE_SUPPLIERS,
  STORAGE_KEYS,
  VARIATION_DETAILS,
  getStatusClass,
  type VariationId,
} from "@/lib/playground-data";

export const Route = createFileRoute("/engineering-handoff")({
  head: () => ({
    meta: [
      { title: "Engineering Handoff | Paryatech Design Playground" },
      {
        name: "description",
        content:
          "Layout specs, token mappings, edge states and implementation notes for the approved Supplier Management design.",
      },
      { property: "og:title", content: "Engineering Handoff | Paryatech Design Playground" },
      {
        property: "og:description",
        content: "Everything engineering needs to build the approved Supplier Management layout.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EngineeringHandoffPage,
});

const LAYOUT_SPECS: Record<VariationId, { label: string; value: string }[]> = {
  A: [
    { label: "Layout", value: "Full-width data table" },
    { label: "Row height", value: "56px" },
    { label: "Columns", value: "7, checkbox column fixed at 40px" },
    { label: "Below 1024px", value: "Table scrolls horizontally" },
    { label: "Key component", value: "Bulk action bar above the table" },
  ],
  B: [
    { label: "Layout", value: "Responsive card grid" },
    { label: "Card padding", value: "16px" },
    { label: "Columns", value: "1 below 640px, 2 from 640px, 3 from 1536px" },
    { label: "Gap", value: "16px" },
    { label: "Key component", value: "Supplier card with action footer" },
  ],
  C: [
    { label: "Layout", value: "List and detail split" },
    { label: "Split", value: "45% list, 55% detail" },
    { label: "List height", value: "430px max, scrolls inside" },
    { label: "Below 768px", value: "Detail stacks under the list" },
    { label: "Key component", value: "Inline edit form, saves on change" },
  ],
};

const TOKEN_MAP = [
  { element: "Primary action button", variable: "light-primary" },
  { element: "Selected row and active nav item", variable: "light-secondary-container" },
  { element: "Page background", variable: "light-surface" },
  { element: "Borders and dividers", variable: "light-outline" },
  { element: "Active status badge", variable: "light-success" },
  { element: "Pending Review status badge", variable: "light-warning" },
  { element: "Onboarding status badge", variable: "light-info" },
  { element: "Suspended status badge and errors", variable: "light-error" },
];

const EDGE_STATES = [
  {
    id: "default",
    label: "Default",
    note: "Rows render in the order returned by the API. Status badges use the semantic tokens above.",
  },
  {
    id: "loading",
    label: "Loading",
    note: "Show four skeleton rows at the final row height so the layout does not shift when data arrives.",
  },
  {
    id: "empty",
    label: "Empty",
    note: "Shown when filters return nothing. Always offer a way to clear the filters.",
  },
  {
    id: "error",
    label: "Error",
    note: "Shown when the request fails. Keep the toolbar usable and offer a retry.",
  },
] as const;
type EdgeStateId = (typeof EDGE_STATES)[number]["id"];

const CHECKLIST = [
  { id: "tokens", label: "Colour, type and spacing tokens mapped to v3.1" },
  { id: "states", label: "Loading, empty and error states specified" },
  { id: "responsive", label: "Behaviour defined at 1024px and 640px" },
  { id: "a11y", label: "Keyboard order and labels reviewed, WCAG AA contrast" },
  { id: "copy", label: "Final copy and status names confirmed with product" },
];

async function copyText(value: string, message: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success(message);
  } catch {
    toast.error("Could not copy", {
      description: "Clipboard access is unavailable in this browser.",
    });
  }
}

function EngineeringHandoffPage() {
  const [approved] = usePersistentState<VariationId>(STORAGE_KEYS.approved, "A");
  const [done, setDone] = usePersistentState<string[]>(STORAGE_KEYS.handoff, ["tokens", "states"]);
  const [edgeState, setEdgeState] = useState<EdgeStateId>("default");
  const details = VARIATION_DETAILS[approved];
  const specs = LAYOUT_SPECS[approved];
  const rows = SAMPLE_SUPPLIERS.slice(0, 4);
  const activeEdge = EDGE_STATES.find((state) => state.id === edgeState) ?? EDGE_STATES[0];
  const tokens = TOKEN_MAP.map((row) => ({
    ...row,
    hex: DESIGN_TOKENS.find((token) => token.variable === row.variable)?.hex ?? "",
  }));

  function toggle(id: string) {
    setDone((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function copySpec() {
    const lines = [
      `Supplier Management v2.4, Variation ${approved} (${details.title})`,
      ...specs.map((spec) => `${spec.label}: ${spec.value}`),
      "",
      ...tokens.map((token) => `${token.element}: ${token.variable} ${token.hex}`),
    ];
    void copyText(lines.join("\n"), "Spec copied to clipboard");
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-primary">Supplier Management v2.4</p>
          <h2 className="mt-1 text-2xl font-semibold">Engineering Handoff</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Specs for the approved layout. This page follows whichever variation is approved in
            Design Exploration.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
            <span className="size-2 rounded-full bg-success" />
            Synced to Variation {approved}
          </span>
          <Button variant="outline" size="sm" onClick={copySpec}>
            <ClipboardCopy aria-hidden="true" /> Copy spec
          </Button>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="surface-panel p-5 sm:p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold">Layout spec</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Variation {approved} · {details.title}
              </p>
            </div>
            <span className="status-pill status-approved">Approved</span>
          </div>
          <dl className="mt-4 divide-y divide-border">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-4 py-3 text-sm first:pt-1"
              >
                <dt className="shrink-0 text-muted-foreground">{spec.label}</dt>
                <dd className="text-right font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
            {details.rationale}
          </p>
          <Button asChild variant="link" className="mt-2 h-auto p-0">
            <Link to="/design-exploration">
              Change approved variation
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="surface-panel min-w-0 overflow-hidden">
          <div className="border-b border-border p-5 sm:px-6">
            <h2 className="text-lg font-semibold">Token mappings</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a row to copy the token name.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead className="bg-muted text-xs text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium sm:px-6">Element</th>
                  <th className="px-3 py-3 font-medium">Token</th>
                  <th className="px-5 py-3 font-medium sm:px-6">Value</th>
                </tr>
              </thead>
              <tbody>
                {tokens.map((token) => (
                  <tr key={token.element} className="border-t border-border">
                    <td className="px-5 py-3 sm:px-6">{token.element}</td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => void copyText(token.variable, `${token.variable} copied`)}
                        aria-label={`Copy token ${token.variable}`}
                        className="inline-flex items-center gap-1.5 rounded font-mono text-xs text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Copy aria-hidden="true" className="size-3" />
                        {token.variable}
                      </button>
                    </td>
                    <td className="px-5 py-3 sm:px-6">
                      <span className="inline-flex items-center gap-2 font-mono text-xs">
                        <span
                          className="size-4 rounded border border-border"
                          style={{ backgroundColor: token.hex }}
                        />
                        {token.hex}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-panel min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Edge-state simulator</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Switch states to see what the supplier list should show.
              </p>
            </div>
            <div
              role="tablist"
              aria-label="Edge states"
              className="flex gap-1 rounded-lg bg-muted p-1"
            >
              {EDGE_STATES.map((state) => (
                <button
                  key={state.id}
                  type="button"
                  role="tab"
                  aria-selected={edgeState === state.id}
                  onClick={() => setEdgeState(state.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${edgeState === state.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {state.label}
                </button>
              ))}
            </div>
          </div>

          <div
            role="tabpanel"
            className="mt-4 min-h-[262px] overflow-hidden rounded-lg border border-border"
          >
            <div className="grid grid-cols-[1.5fr_1fr_0.8fr] gap-3 bg-muted px-4 py-2.5 text-xs font-medium text-muted-foreground">
              <span>Supplier</span>
              <span>Location</span>
              <span>Status</span>
            </div>
            {edgeState === "default"
              ? rows.map((supplier) => (
                  <div
                    key={supplier.id}
                    className="grid h-14 grid-cols-[1.5fr_1fr_0.8fr] items-center gap-3 border-t border-border px-4 text-sm"
                  >
                    <span className="truncate font-medium">{supplier.name}</span>
                    <span className="truncate text-muted-foreground">{supplier.location}</span>
                    <span>
                      <span className={`status-pill ${getStatusClass(supplier.status)}`}>
                        {supplier.status}
                      </span>
                    </span>
                  </div>
                ))
              : null}
            {edgeState === "loading"
              ? rows.map((supplier) => (
                  <div
                    key={supplier.id}
                    aria-hidden="true"
                    className="grid h-14 grid-cols-[1.5fr_1fr_0.8fr] items-center gap-3 border-t border-border px-4"
                  >
                    <span className="h-3 w-3/4 animate-pulse rounded bg-muted" />
                    <span className="h-3 w-1/2 animate-pulse rounded bg-muted" />
                    <span className="h-5 w-16 animate-pulse rounded-full bg-muted" />
                  </div>
                ))
              : null}
            {edgeState === "loading" ? (
              <p className="sr-only" role="status">
                Loading suppliers
              </p>
            ) : null}
            {edgeState === "empty" ? (
              <div className="flex h-56 flex-col items-center justify-center border-t border-border px-4 text-center">
                <Inbox aria-hidden="true" className="size-6 text-muted-foreground" />
                <p className="mt-3 text-sm font-medium">No suppliers match these filters</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different search term or status.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => setEdgeState("default")}
                >
                  Clear filters
                </Button>
              </div>
            ) : null}
            {edgeState === "error" ? (
              <div
                role="alert"
                className="flex h-56 flex-col items-center justify-center border-t border-border px-4 text-center"
              >
                <CircleAlert aria-hidden="true" className="size-6 text-destructive" />
                <p className="mt-3 text-sm font-medium">Suppliers could not be loaded</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Check your connection and try again.
                </p>
                <Button size="sm" className="mt-3" onClick={() => setEdgeState("loading")}>
                  <RefreshCw aria-hidden="true" /> Retry
                </Button>
              </div>
            ) : null}
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            <span className="font-medium text-foreground">{activeEdge.label}:</span>{" "}
            {activeEdge.note}
          </p>
        </div>

        <div className="surface-panel p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Handoff checklist</h2>
            <span className="text-xs text-muted-foreground">
              {done.filter((id) => CHECKLIST.some((item) => item.id === id)).length} of{" "}
              {CHECKLIST.length} ready
            </span>
          </div>
          <ul className="mt-4 space-y-1">
            {CHECKLIST.map((item) => (
              <li key={item.id}>
                <label className="flex cursor-pointer items-start gap-3 rounded-md px-2 py-2.5 text-sm hover:bg-muted">
                  <input
                    type="checkbox"
                    checked={done.includes(item.id)}
                    onChange={() => toggle(item.id)}
                    className="mt-0.5 size-4 accent-[var(--color-primary)]"
                  />
                  <span
                    className={done.includes(item.id) ? "text-muted-foreground line-through" : ""}
                  >
                    {item.label}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Implementation notes
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
              <li>Search filters on name, category, location and supplier code.</li>
              <li>Status changes apply immediately and show a confirmation toast.</li>
              <li>Supplier edits and the approved variation persist in local storage.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
