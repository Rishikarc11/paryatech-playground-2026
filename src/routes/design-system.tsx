import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Palette, Type } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { DESIGN_TOKENS } from "@/lib/playground-data";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Design System | Paryatech Design Playground" },
      { name: "description", content: "Explore Paryatech's color, type, spacing, and interactive component tokens." },
      { property: "og:title", content: "Design System | Paryatech Design Playground" },
      { property: "og:description", content: "Reference and test the shared Paryatech design language." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignSystemPage,
});

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success(`${value} copied`, { description: "Ready to paste into your design file." });
  } catch {
    toast.error("Could not copy this value", { description: "Clipboard access is unavailable in this browser." });
  }
}

function DesignSystemPage() {
  const [inputValue, setInputValue] = useState("Supplier name");
  const [isApproved, setIsApproved] = useState(false);
  const [showError, setShowError] = useState(false);
  const [choice, setChoice] = useState("Active");
  const typeScale = [
    { name: "Display MD", details: "Inter · 700 · 32px", sample: "Aa", size: "text-4xl font-bold" },
    { name: "Body MD", details: "Inter · 400 · 16px", sample: "Aa", size: "text-3xl font-normal" },
    { name: "Mono SM", details: "Fragment Mono · 400 · 12px", sample: "Aa", size: "font-mono text-3xl" },
  ];
  const spacing = [4, 8, 12, 16, 24, 32];
  const radii = ["sm · 4px", "md · 8px", "lg · 12px", "full · 999px"];

  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-primary">Foundations & components</p>
          <h2 className="mt-1 text-2xl font-semibold">Paryatech Design System</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">A shared foundation for consistent, accessible travel operations experiences.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium"><span className="size-2 rounded-full bg-success" />v3.1 · Synced</span>
      </section>

      <section aria-label="Foundation examples" className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="surface-panel relative min-h-[112px] overflow-hidden p-4">
          <p className="text-xs font-medium">Primary</p><p className="mt-1 text-xs text-muted-foreground">#2A1484</p><div className="absolute inset-x-0 bottom-0 h-1/3 bg-primary" />
        </div>
        <div className="surface-panel relative min-h-[112px] overflow-hidden p-4">
          <p className="text-xs font-medium">Secondary</p><p className="mt-1 text-xs text-muted-foreground">#5A5893</p><div className="absolute inset-x-0 bottom-0 h-1/3 bg-secondary" />
        </div>
        <div className="surface-panel min-h-[112px] p-4"><p className="text-xs font-medium">Display MD</p><p className="text-xs text-muted-foreground">Inter · 700</p><p className="mt-1 text-right text-4xl font-bold">Aa</p></div>
        <div className="surface-panel min-h-[112px] p-4"><div className="flex items-center justify-between"><p className="text-xs font-medium">Feedback</p><span className="text-[0.65rem] text-muted-foreground">Badge</span></div><div className="mt-5 flex flex-wrap gap-1.5"><span className="status-pill status-approved">Approved</span><span className="status-pill status-review">In Review</span><span className="status-pill status-suspended">Suspended</span></div></div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2"><Palette aria-hidden="true" className="size-4 text-primary" /><h2 className="text-lg font-semibold">Color tokens</h2><span className="text-xs text-muted-foreground">{DESIGN_TOKENS.length} reference values</span></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {DESIGN_TOKENS.map((token) => (
            <button
              key={token.variable}
              type="button"
              onClick={() => void copyText(token.hex)}
              aria-label={`Copy ${token.name} ${token.hex}`}
              className="group min-w-0 rounded-lg border border-border bg-card p-3 text-left transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="h-[74px] rounded-md border border-border" style={{ backgroundColor: token.hex }} />
              <div className="mt-2 flex items-start justify-between gap-2">
                <div className="min-w-0"><p className="truncate text-sm font-medium">{token.name}</p><p className="mt-0.5 truncate font-mono text-[0.68rem] text-muted-foreground">{token.variable}</p></div>
                <span className="shrink-0 inline-flex items-center gap-1 font-mono text-[0.68rem] text-muted-foreground"><Copy aria-hidden="true" className="size-3" />{token.hex}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="surface-panel p-5 sm:p-6">
          <div className="flex items-center gap-2"><Type aria-hidden="true" className="size-4 text-primary" /><h2 className="text-lg font-semibold">Typography scale</h2></div>
          <div className="mt-4 divide-y divide-border">
            {typeScale.map((item) => <div key={item.name} className="flex items-center justify-between gap-4 py-3 first:pt-0"><div><p className="text-sm font-medium">{item.name}</p><p className="mt-1 text-xs text-muted-foreground">{item.details}</p></div><span className={item.size}>{item.sample}</span></div>)}
          </div>
          <div className="mt-5 border-t border-border pt-4"><p className="text-sm font-medium">Spacing tokens</p><div className="mt-3 flex flex-wrap items-end gap-3">{spacing.map((item) => <div key={item} className="flex flex-col items-center gap-1"><span className="rounded-sm bg-primary-container" style={{ width: item * 2, height: item * 2, display: "block" }} /><span className="text-[0.68rem] text-muted-foreground">{item}px</span></div>)}</div></div>
          <div className="mt-5 border-t border-border pt-4"><p className="text-sm font-medium">Border radius</p><div className="mt-3 flex flex-wrap gap-3">{radii.map((item) => <span key={item} className="rounded-md border border-border bg-muted px-3 py-2 text-xs text-muted-foreground">{item}</span>)}</div></div>
        </div>

        <div className="surface-panel p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Interactive components</h2>
          <p className="mt-1 text-sm text-muted-foreground">Live states for the controls used throughout the workspace.</p>
          <div className="mt-5 space-y-5">
            <div><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Buttons & variants</p><div className="flex flex-wrap items-center gap-2"><Button onClick={() => setIsApproved(!isApproved)}>{isApproved ? <Check aria-hidden="true" /> : null}{isApproved ? "Approved" : "Approve Variation"}</Button><Button variant="outline" onClick={() => toast("Draft saved", { description: "Your design review is up to date." })}>Secondary action</Button><Button disabled>Disabled</Button></div></div>
            <div><label htmlFor="system-preview-input" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Text input</label><input id="system-preview-input" value={inputValue} onChange={(event) => setInputValue(event.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring" /><p className="mt-1 text-xs text-muted-foreground">Default · Focus · Disabled</p><input aria-label="Disabled example field" disabled value="Disabled field" readOnly className="mt-2 h-9 w-full rounded-md border border-input bg-muted px-3 text-xs text-muted-foreground" /></div>
            <div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="status-preview" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Selection control</label><select id="status-preview" value={choice} onChange={(event) => setChoice(event.target.value)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><option>Active</option><option>Pending Review</option><option>Onboarding</option><option>Suspended</option></select></div><div className="flex items-end"><label className="flex h-10 items-center gap-2 text-sm"><input type="checkbox" defaultChecked className="size-4 accent-primary" />Include inactive suppliers</label></div></div>
            <div><div className="mb-2 flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Validation state</p><Button variant="link" size="sm" className="h-auto p-0" onClick={() => setShowError(!showError)}>{showError ? "Clear error" : "Show error"}</Button></div><input aria-invalid={showError} className={`h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring ${showError ? "border-destructive" : "border-input"}`} placeholder="Partner ID" /><p className={`mt-1 text-xs ${showError ? "text-destructive" : "text-muted-foreground"}`}>{showError ? "Enter a valid supplier ID." : "Enter the partner reference to continue."}</p></div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="surface-panel overflow-hidden">
          <div className="border-b border-border p-5"><h2 className="font-semibold">Tables, cards & badges</h2><p className="mt-1 text-sm text-muted-foreground">A consistent surface system for operational content.</p></div>
          <div className="grid gap-4 p-5 md:grid-cols-2">
            <article className="rounded-lg border border-border bg-card p-4"><div className="flex items-start justify-between gap-2"><div><h3 className="text-sm font-semibold">Supplier Management v2.4</h3><p className="mt-1 text-xs text-muted-foreground">Updated 2 hours ago</p></div><span className="status-pill status-review">In Review</span></div><p className="mt-3 text-sm text-muted-foreground">Three layout explorations ready for product review.</p></article>
            <div className="overflow-hidden rounded-lg border border-border"><div className="grid grid-cols-2 bg-muted px-3 py-2 text-xs font-medium text-muted-foreground"><span>Supplier</span><span>Status</span></div><div className="space-y-0"><div className="grid grid-cols-2 items-center border-t border-border px-3 py-2.5 text-xs"><span className="truncate">Amadeus Connect</span><span><span className="status-pill status-active">Active</span></span></div><div className="grid grid-cols-2 items-center border-t border-border px-3 py-2.5 text-xs"><span className="truncate">Pacific Rim Air</span><span><span className="status-pill status-pending">Pending</span></span></div></div></div>
          </div>
        </div>
        <div className="surface-panel p-5 sm:p-6"><h2 className="font-semibold">Navigation & usage guidelines</h2><p className="mt-1 text-sm text-muted-foreground">Patterns for a clear, predictable workspace.</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{[{ title: "Navigation", body: "Keep the current destination visibly active and label each workspace section." }, { title: "Actions", body: "Use one clear primary action per surface; keep supporting actions outlined or quiet." }, { title: "Feedback", body: "Pair status color with a readable label, never color alone." }, { title: "Forms", body: "Keep labels visible and place validation beside the field that needs attention." }].map((item) => <div key={item.title} className="rounded-md border border-border bg-surface-warm p-3"><h3 className="text-sm font-semibold">{item.title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{item.body}</p></div>)}</div></div>
      </section>
    </div>
  );
}