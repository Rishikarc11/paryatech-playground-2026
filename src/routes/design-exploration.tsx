import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  MessageSquareText,
  RotateCcw,
  Search,
  Send,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { SupplierPreview } from "@/components/supplier-preview";
import { usePersistentState } from "@/hooks/use-persistent-state";
import {
  INITIAL_COMMENTS,
  SAMPLE_SUPPLIERS,
  STORAGE_KEYS,
  VARIATION_DETAILS,
  getStatusClass,
  type DesignComment,
  type Supplier,
  type SupplierStatus,
  type VariationId,
} from "@/lib/playground-data";

export const Route = createFileRoute("/design-exploration")({
  head: () => ({
    meta: [
      { title: "Design Exploration | Paryatech Design Playground" },
      {
        name: "description",
        content:
          "Compare three Supplier Management layouts, collect feedback and approve a direction.",
      },
      { property: "og:title", content: "Design Exploration | Paryatech Design Playground" },
      {
        property: "og:description",
        content:
          "Table-first, card-first and split-view layouts for Supplier Management, side by side.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignExplorationPage,
});

const VARIATIONS: VariationId[] = ["A", "B", "C"];
const STATUSES: SupplierStatus[] = ["Active", "Pending Review", "Onboarding", "Suspended"];
const fieldClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring";

function DesignExplorationPage() {
  const [suppliers, setSuppliers] = usePersistentState<Supplier[]>(
    STORAGE_KEYS.suppliers,
    SAMPLE_SUPPLIERS,
  );
  const [selected, setSelected] = usePersistentState<VariationId>(STORAGE_KEYS.selected, "A");
  const [approved, setApproved] = usePersistentState<VariationId>(STORAGE_KEYS.approved, "A");
  const [comments, setComments] = usePersistentState<DesignComment[]>(
    STORAGE_KEYS.comments,
    INITIAL_COMMENTS,
  );
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<SupplierStatus | "All">("All");
  const [checked, setChecked] = useState<string[]>([]);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return suppliers.filter((supplier) => {
      const matchesStatus = statusFilter === "All" || supplier.status === statusFilter;
      const haystack =
        `${supplier.name} ${supplier.category} ${supplier.location} ${supplier.country} ${supplier.code}`.toLowerCase();
      return matchesStatus && (term === "" || haystack.includes(term));
    });
  }, [query, statusFilter, suppliers]);

  const details = VARIATION_DETAILS[selected];
  const focus = filtered.find((supplier) => supplier.id === focusId) ?? filtered.at(0);
  const checkedVisible = checked.filter((id) => filtered.some((supplier) => supplier.id === id));
  const allChecked = filtered.length > 0 && checkedVisible.length === filtered.length;

  function updateSupplier(id: string, patch: Partial<Supplier>) {
    setSuppliers((current) =>
      current.map((supplier) => (supplier.id === id ? { ...supplier, ...patch } : supplier)),
    );
  }

  function bulkStatus(status: SupplierStatus) {
    setSuppliers((current) =>
      current.map((supplier) =>
        checkedVisible.includes(supplier.id) ? { ...supplier, status } : supplier,
      ),
    );
    toast.success(
      `${checkedVisible.length} supplier${checkedVisible.length === 1 ? "" : "s"} set to ${status}`,
    );
    setChecked([]);
  }

  function toggleChecked(id: string) {
    setChecked((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function resetData() {
    setSuppliers(SAMPLE_SUPPLIERS);
    setChecked([]);
    setQuery("");
    setStatusFilter("All");
    toast("Sample supplier data restored");
  }

  function approve() {
    setApproved(selected);
    toast.success(`Variation ${selected} approved`, {
      description: "Engineering Handoff now reflects this layout.",
    });
  }

  function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;
    setComments((current) => [
      {
        id: `comment-${Date.now()}`,
        author: "Elena Vance",
        role: "Lead Product Designer",
        variation: selected,
        body,
        time: "Just now",
      },
      ...current,
    ]);
    setDraft("");
    toast.success("Comment added");
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-primary">Supplier Management v2.4</p>
          <h2 className="mt-1 text-2xl font-semibold">Design Exploration & Iteration</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Three layouts for the same supplier list. Try each one with live data, leave feedback
            and approve a direction for handoff.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
            <BadgeCheck aria-hidden="true" className="size-3.5 text-success" />
            Variation {approved} approved
          </span>
          <Button variant="outline" size="sm" onClick={resetData}>
            <RotateCcw aria-hidden="true" /> Reset data
          </Button>
        </div>
      </section>

      <section aria-label="Layout variations" className="grid gap-4 lg:grid-cols-3">
        {VARIATIONS.map((id) => {
          const item = VARIATION_DETAILS[id];
          const active = id === selected;
          const count = comments.filter((comment) => comment.variation === id).length;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(id)}
              className={`surface-panel flex flex-col p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${active ? "ring-2 ring-primary" : "hover:border-primary/50"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                  Variation {id} · {item.short}
                </p>
                {id === approved ? (
                  <span className="status-pill status-approved">Approved</span>
                ) : (
                  <span className="status-pill status-draft">In review</span>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{item.focus}</p>
              <div
                className="pointer-events-none mt-3 rounded-lg bg-surface-warm p-2.5"
                aria-hidden="true"
              >
                <SupplierPreview variant={id} suppliers={suppliers} />
              </div>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MessageSquareText aria-hidden="true" className="size-3.5" />
                {count} comment{count === 1 ? "" : "s"}
              </p>
            </button>
          );
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.75fr_0.8fr]">
        <div className="surface-panel min-w-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
            <div>
              <h2 className="text-lg font-semibold">{details.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {filtered.length} of {suppliers.length} suppliers
              </p>
            </div>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <div className="relative min-w-[180px] flex-1 sm:w-56 sm:flex-none">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="search"
                  aria-label="Search suppliers"
                  placeholder="Search suppliers"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className={`${fieldClass} pl-9`}
                />
              </div>
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as SupplierStatus | "All")}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value="All">All statuses</option>
                {STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="px-5 py-14 text-center">
              <p className="text-sm font-medium">No suppliers match these filters</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different search term or status.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setQuery("");
                  setStatusFilter("All");
                }}
              >
                Clear filters
              </Button>
            </div>
          ) : selected === "A" ? (
            <>
              {checkedVisible.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2 border-b border-border bg-secondary-container px-5 py-2.5 text-sm text-accent-foreground">
                  <span className="mr-auto font-medium">{checkedVisible.length} selected</span>
                  <Button size="sm" onClick={() => bulkStatus("Active")}>
                    Mark Active
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => bulkStatus("Suspended")}>
                    Suspend
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setChecked([])}>
                    Clear
                  </Button>
                </div>
              ) : null}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead className="bg-muted text-xs text-muted-foreground">
                    <tr>
                      <th className="w-10 px-5 py-3">
                        <input
                          type="checkbox"
                          aria-label="Select all suppliers"
                          checked={allChecked}
                          onChange={() =>
                            setChecked(allChecked ? [] : filtered.map((supplier) => supplier.id))
                          }
                          className="size-4 accent-[var(--color-primary)]"
                        />
                      </th>
                      <th className="px-3 py-3 font-medium">Supplier</th>
                      <th className="px-3 py-3 font-medium">Location</th>
                      <th className="px-3 py-3 text-right font-medium">Avg. rate</th>
                      <th className="px-3 py-3 text-right font-medium">Commission</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((supplier) => (
                      <tr
                        key={supplier.id}
                        className={`border-t border-border ${checked.includes(supplier.id) ? "bg-secondary-container/40" : ""}`}
                      >
                        <td className="px-5 py-3.5">
                          <input
                            type="checkbox"
                            aria-label={`Select ${supplier.name}`}
                            checked={checked.includes(supplier.id)}
                            onChange={() => toggleChecked(supplier.id)}
                            className="size-4 accent-[var(--color-primary)]"
                          />
                        </td>
                        <td className="px-3 py-3.5">
                          <span className="font-medium">{supplier.name}</span>
                          <span className="mt-0.5 block font-mono text-[0.68rem] text-muted-foreground">
                            {supplier.code} · {supplier.category}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 text-muted-foreground">
                          {supplier.location}, {supplier.country}
                        </td>
                        <td className="px-3 py-3.5 text-right tabular-nums">{supplier.rate}</td>
                        <td className="px-3 py-3.5 text-right tabular-nums">
                          {supplier.commission}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`status-pill ${getStatusClass(supplier.status)}`}>
                            {supplier.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : selected === "B" ? (
            <div className="grid gap-4 p-5 sm:grid-cols-2 2xl:grid-cols-3">
              {filtered.map((supplier) => (
                <article
                  key={supplier.id}
                  className="flex flex-col rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold">{supplier.name}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{supplier.category}</p>
                    </div>
                    <span className={`status-pill ${getStatusClass(supplier.status)}`}>
                      {supplier.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {supplier.location}, {supplier.country}
                  </p>
                  <p className="mt-1 truncate font-mono text-[0.7rem] text-muted-foreground">
                    {supplier.email}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                    <p className="text-sm">
                      <span className="font-semibold text-primary">{supplier.rate}</span>
                      <span className="text-muted-foreground"> · {supplier.commission}</span>
                    </p>
                    {supplier.status === "Active" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelected("C");
                          setFocusId(supplier.id);
                        }}
                      >
                        View contract
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => {
                          updateSupplier(supplier.id, { status: "Active" });
                          toast.success(`${supplier.name} activated`);
                        }}
                      >
                        Activate
                      </Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
              <ul className="max-h-[430px] overflow-y-auto border-b border-border p-2 md:border-b-0 md:border-r">
                {filtered.map((supplier) => {
                  const active = supplier.id === focus?.id;
                  return (
                    <li key={supplier.id}>
                      <button
                        type="button"
                        aria-current={active ? "true" : undefined}
                        onClick={() => setFocusId(supplier.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${active ? "bg-secondary-container text-accent-foreground" : "hover:bg-muted"}`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{supplier.name}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {supplier.location}, {supplier.country}
                          </span>
                        </span>
                        <span className={`status-pill ${getStatusClass(supplier.status)}`}>
                          {supplier.status}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {focus ? (
                <div className="min-w-0 p-5">
                  <p className="font-mono text-[0.7rem] text-muted-foreground">{focus.code}</p>
                  <h3 className="mt-1 text-base font-semibold">{focus.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {focus.category} · {focus.email}
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Avg. rate
                      <input
                        value={focus.rate}
                        onChange={(event) => updateSupplier(focus.id, { rate: event.target.value })}
                        className={`${fieldClass} mt-2 font-normal normal-case tracking-normal text-foreground`}
                      />
                    </label>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Commission
                      <input
                        value={focus.commission}
                        onChange={(event) =>
                          updateSupplier(focus.id, { commission: event.target.value })
                        }
                        className={`${fieldClass} mt-2 font-normal normal-case tracking-normal text-foreground`}
                      />
                    </label>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
                      Contract status
                      <select
                        value={focus.status}
                        onChange={(event) =>
                          updateSupplier(focus.id, { status: event.target.value as SupplierStatus })
                        }
                        className={`${fieldClass} mt-2 font-normal normal-case tracking-normal text-foreground`}
                      >
                        {STATUSES.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Check aria-hidden="true" className="size-3.5 text-success" /> Changes save
                    automatically in this browser.
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="surface-panel p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Rationale · Variation {selected}
            </p>
            <p className="mt-2 text-sm leading-6">{details.rationale}</p>
            <p className="mt-2 text-sm text-muted-foreground">Best for: {details.focus}.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={approve} disabled={approved === selected}>
                {approved === selected ? <Check aria-hidden="true" /> : null}
                {approved === selected ? "Approved" : `Approve Variation ${selected}`}
              </Button>
              <Button asChild variant="link" className="px-1">
                <Link to="/engineering-handoff">
                  View handoff spec
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="surface-panel p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-semibold">Team feedback</h2>
              <span className="text-xs text-muted-foreground">
                {comments.length} comment{comments.length === 1 ? "" : "s"}
              </span>
            </div>
            <form onSubmit={addComment} className="mt-3">
              <label htmlFor="feedback-draft" className="sr-only">
                Add a comment on Variation {selected}
              </label>
              <textarea
                id="feedback-draft"
                rows={3}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={`Comment on Variation ${selected}`}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              />
              <div className="mt-2 flex justify-end">
                <Button type="submit" size="sm" disabled={draft.trim() === ""}>
                  <Send aria-hidden="true" /> Add comment
                </Button>
              </div>
            </form>
            {comments.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                No feedback yet. Be the first to comment.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-border">
                {comments.map((comment) => (
                  <li key={comment.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      <span className="font-medium">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">{comment.role}</span>
                      <button
                        type="button"
                        onClick={() => setSelected(comment.variation)}
                        className="status-pill status-info ml-auto"
                      >
                        Var {comment.variation}
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{comment.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{comment.time}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
