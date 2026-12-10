import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Boxes, FolderOpen, MessageSquareText, Palette, PanelsTopLeft, PencilRuler } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DESIGN_TOKENS, INITIAL_COMMENTS, STORAGE_KEYS, VARIATION_DETAILS, type VariationId } from "@/lib/playground-data";
import { usePersistentState } from "@/hooks/use-persistent-state";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview | Paryatech Design Playground" },
      { name: "description", content: "A connected design workspace for Paryatech product teams." },
      { property: "og:title", content: "Overview | Paryatech Design Playground" },
      { property: "og:description", content: "Track design work, review supplier layouts, and prepare engineering handoffs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OverviewPage,
});

function OverviewPage() {
  const [approved] = usePersistentState<VariationId>(STORAGE_KEYS.approved, "A");
  const [comments] = usePersistentState(STORAGE_KEYS.comments, INITIAL_COMMENTS);
  const stats = [
    { label: "Total design projects", value: "14", note: "+2 this quarter", icon: FolderOpen },
    { label: "Components in design system", value: "24", note: "100% WCAG AA", icon: Boxes },
    { label: "Designs awaiting review", value: String(Math.max(0, 3 - (approved ? 1 : 0))), note: `${comments.length} active comments`, icon: MessageSquareText },
    { label: "Approved designs", value: "10", note: `Var ${approved} signed off`, icon: BadgeCheck },
  ];
  const modules = [
    { title: "Design System", description: "Explore Paryatech’s foundational tokens, interactive component states, and copyable HEX values.", detail: `${DESIGN_TOKENS.length} color tokens · 3 type levels · 6 components`, link: "/design-system" as const, label: "Open Design System", icon: Palette },
    { title: "Design Exploration & Iteration", description: "Compare table-first, card-first, and split-view layouts, gather team feedback, and approve a direction.", detail: "3 Supplier Management variations", link: "/design-exploration" as const, label: "Review Variations", icon: PanelsTopLeft },
    { title: "Engineering Handoff", description: "Inspect finalized specs, token mappings, loading/error/empty states, and implementation notes.", detail: `Synced to Variation ${approved}`, link: "/engineering-handoff" as const, label: "View Handoff Spec", icon: PencilRuler },
  ];
  const activity = [
    { icon: MessageSquareText, title: "Marcus Chen", action: `commented on Variation ${approved} (${VARIATION_DETAILS[approved].short})`, context: "Supplier Management · 2 hours ago" },
    { icon: Palette, title: "Elena Vance", action: "published 6 updated component tokens", context: "Design System · 5 hours ago" },
    { icon: PencilRuler, title: "Priya Nair", action: "requested engineering handoff spec", context: "Corporate Fare Rules · Yesterday" },
    { icon: BadgeCheck, title: "Liam O’Connor", action: "verified WCAG AA contrast on semantic badges", context: "Design System · 2 days ago" },
  ];
  const projects = [
    { name: "Supplier Management v2.4", module: "Design Exploration", owner: "Elena Vance", updated: "2h ago", status: "In Review", className: "status-review", link: "/design-exploration" as const },
    { name: "Paryatech Core Tokens v3.1", module: "Design System", owner: "Liam O’Connor", updated: "Yesterday", status: "Approved", className: "status-approved", link: "/design-system" as const },
    { name: "Corporate Fare Rules Engine", module: "Engineering Handoff", owner: "Marcus Chen", updated: "2d ago", status: "Approved", className: "status-approved", link: "/engineering-handoff" as const },
    { name: "Multi-Currency Payouts", module: "Design Exploration", owner: "Priya Nair", updated: "4d ago", status: "Draft", className: "status-draft", link: "/design-exploration" as const },
  ];

  return (
    <div className="space-y-8">
      <section className="surface-panel flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-primary">Design operations</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-[1.7rem]">Welcome back, Elena</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
            Central workspace for Paryatech’s travel SaaS design operations. Review Supplier Management explorations, verify core tokens, and prepare engineering handoffs.
          </p>
        </div>
        <Button asChild className="shrink-0">
          <Link to="/design-exploration"><PanelsTopLeft aria-hidden="true" /> Review Supplier Management</Link>
        </Button>
      </section>

      <section aria-label="Workspace metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="surface-panel p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="max-w-[13rem] text-sm font-medium text-muted-foreground">{stat.label}</p>
                <Icon aria-hidden="true" className="size-[18px] shrink-0 text-primary" />
              </div>
              <div className="mt-7 flex items-end justify-between gap-2">
                <span className="text-4xl font-semibold tabular-nums">{stat.value}</span>
                <span className="text-right text-xs text-muted-foreground">{stat.note}</span>
              </div>
            </div>
          );
        })}
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-semibold">Connected Modules</h2>
          <p className="text-sm text-muted-foreground">End-to-end design-to-engineering workflow</p>
        </div>
        <div className="grid gap-4 xl:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <article key={module.title} className="surface-panel flex min-h-[245px] flex-col p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary-container text-accent-foreground"><Icon aria-hidden="true" className="size-5" /></span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold leading-6">{module.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{module.detail}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{module.description}</p>
                <div className="mt-4 border-t border-border pt-3">
                  <Button asChild variant="link" className="h-auto p-0 text-primary">
                    <Link to={module.link}>{module.label}<ArrowRight aria-hidden="true" /></Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="surface-panel p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Recent Design Activity</h2>
          <div className="mt-4 divide-y divide-border">
            {activity.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title + item.action} className="flex gap-3 py-3.5 first:pt-1">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-surface-warm text-muted-foreground"><Icon aria-hidden="true" className="size-4" /></span>
                  <div className="min-w-0 text-sm">
                    <p className="leading-5"><span className="font-medium">{item.title}</span> {item.action}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.context}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="surface-panel min-w-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-6">
            <h2 className="text-lg font-semibold">Recently Updated Projects</h2>
            <Button asChild variant="link" className="h-auto p-0"><Link to="/design-exploration">Open active review</Link></Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[610px] border-collapse text-left text-sm">
              <thead className="bg-muted text-xs text-muted-foreground">
                <tr><th className="px-5 py-3 font-medium">Project</th><th className="px-4 py-3 font-medium">Owner</th><th className="px-4 py-3 font-medium">Updated</th><th className="px-4 py-3 font-medium">Status</th></tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.name} className="border-t border-border">
                    <td className="px-5 py-4"><Link to={project.link} className="font-medium hover:text-primary">{project.name}<span className="mt-1 block text-xs font-normal text-muted-foreground">{project.module}</span></Link></td>
                    <td className="px-4 py-4 text-muted-foreground">{project.owner}</td>
                    <td className="px-4 py-4 text-xs text-muted-foreground">{project.updated}</td>
                    <td className="px-4 py-4"><span className={`status-pill ${project.className}`}>{project.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}