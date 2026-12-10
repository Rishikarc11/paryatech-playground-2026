import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, Boxes, BriefcaseBusiness, ClipboardCheck, LayoutDashboard, Palette } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const navigation = [
  { title: "Overview", to: "/", icon: LayoutDashboard },
  { title: "Design System", to: "/design-system", icon: Palette },
  { title: "Design Exploration", to: "/design-exploration", icon: BriefcaseBusiness },
  { title: "Engineering Handoff", to: "/engineering-handoff", icon: ClipboardCheck },
] as const;

const pageNames: Record<string, string> = {
  "/": "Overview",
  "/design-system": "Design System",
  "/design-exploration": "Design Exploration",
  "/engineering-handoff": "Engineering Handoff",
};

export function AppShell({ children }: { children: ReactNode }) {
  const currentPath = useRouterState({ select: (state) => state.location.pathname });
  const pageName = pageNames[currentPath] ?? "Design Playground";

  return (
    <div className="min-h-screen bg-surface-warm md:flex">
      <aside className="flex shrink-0 flex-col border-b border-border bg-sidebar text-sidebar-foreground md:min-h-screen md:w-[272px] md:border-b-0 md:border-r">
        <div className="flex h-[76px] items-center gap-3 border-b border-sidebar-border px-5">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">P.</div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Paryatech</p>
            <p className="truncate text-xs text-muted-foreground">Design Playground</p>
          </div>
        </div>
        <div className="px-4 pt-6">
          <p className="px-2 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-muted-foreground">Workspace</p>
          <nav aria-label="Workspace" className="mt-3 flex gap-1 overflow-x-auto pb-2 md:flex-col md:overflow-visible">
            {navigation.map((item) => {
              const active = currentPath === item.to;
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-10 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors md:w-full ${
                    active
                      ? "bg-secondary-container text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto hidden border-t border-sidebar-border p-4 md:block">
          <div className="flex items-center gap-3 rounded-lg bg-muted px-3 py-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">EV</div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Elena Vance</p>
              <p className="truncate text-xs text-muted-foreground">Lead Product Designer</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-6 lg:px-9">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted-foreground">Paryatech / <span className="text-foreground">{pageName}</span></p>
            <h1 className="mt-0.5 truncate text-lg font-semibold text-foreground">{pageName}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-surface-warm px-3 py-1.5 text-xs font-medium text-muted-foreground sm:flex">
              <span className="size-2 rounded-full bg-success" />
              v3.1 Tokens Synced
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Notifications, 2 unread"
              title="Notifications"
              onClick={() => toast("You’re all caught up", { description: "Two workspace updates are ready for review." })}
            >
              <Bell aria-hidden="true" />
            </Button>
          </div>
        </header>
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <div className="mx-auto w-full max-w-[1600px]">{children}</div>
        </main>
        <div className="flex items-center justify-center gap-2 border-t border-border bg-card px-4 py-3 text-xs text-muted-foreground md:hidden">
          <Boxes aria-hidden="true" className="size-3.5" />
          Elena Vance · Lead Product Designer
        </div>
      </div>
    </div>
  );
}