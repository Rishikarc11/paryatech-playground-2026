import type { Supplier, VariationId } from "@/lib/playground-data";
import { VARIATION_DETAILS, getStatusClass } from "@/lib/playground-data";

export function SupplierPreview({ variant, suppliers }: { variant: VariationId; suppliers: Supplier[] }) {
  const visible = suppliers.slice(0, 4);
  const focus = visible.at(0);

  if (variant === "B") {
    return (
      <div className="grid grid-cols-2 gap-2">
        {visible.slice(0, 4).map((supplier) => (
          <div key={supplier.id} className="min-w-0 rounded-md border border-border bg-card p-2.5">
            <p className="truncate text-[0.68rem] font-semibold">{supplier.name}</p>
            <p className="mt-1 truncate text-[0.62rem] text-muted-foreground">{supplier.location}, {supplier.country}</p>
            <div className="mt-2 flex items-center justify-between gap-1 border-t border-border pt-2">
              <span className="text-[0.62rem] font-medium text-primary">{supplier.rate}</span>
              <span className={`status-pill ${getStatusClass(supplier.status)}`}>{supplier.status}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "C") {
    return (
      <div className="grid grid-cols-[0.9fr_1.1fr] overflow-hidden rounded-md border border-border bg-card">
        <div className="border-r border-border p-2">
          {visible.slice(0, 3).map((supplier, index) => (
            <div key={supplier.id} className={`truncate rounded px-2 py-1.5 text-[0.62rem] ${index === 0 ? "bg-secondary-container font-medium text-accent-foreground" : "text-muted-foreground"}`}>
              {supplier.name}
            </div>
          ))}
        </div>
        <div className="min-w-0 p-3">
          {focus ? (
            <>
              <p className="truncate text-[0.68rem] font-semibold">{focus.name}</p>
              <p className="mt-1 truncate text-[0.62rem] text-muted-foreground">{focus.location}, {focus.country}</p>
              <div className="mt-2 flex gap-2">
                <span className="rounded bg-muted px-2 py-1 text-[0.6rem]">{focus.rate}</span>
                <span className="rounded bg-muted px-2 py-1 text-[0.6rem]">{focus.commission}</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-secondary-container"><div className="h-full w-2/3 rounded-full bg-primary" /></div>
            </>
          ) : <p className="text-xs text-muted-foreground">Select a supplier</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <div className="grid grid-cols-[1.4fr_0.8fr_0.7fr] gap-2 border-b border-border bg-muted px-2.5 py-1.5 text-[0.58rem] font-medium text-muted-foreground">
        <span>Supplier</span><span>Location</span><span>Status</span>
      </div>
      {visible.map((supplier) => (
        <div key={supplier.id} className="grid grid-cols-[1.4fr_0.8fr_0.7fr] items-center gap-2 border-b border-border px-2.5 py-2 last:border-b-0">
          <span className="truncate text-[0.63rem] font-medium">{supplier.name}</span>
          <span className="truncate text-[0.6rem] text-muted-foreground">{supplier.location}</span>
          <span className={`status-pill w-fit ${getStatusClass(supplier.status)}`}>{supplier.status}</span>
        </div>
      ))}
    </div>
  );
}

export function VariationLabel({ variant }: { variant: VariationId }) {
  return <>{VARIATION_DETAILS[variant].short}</>;
}