import { Receipt, Download } from "lucide-react";
import { useBillingHistory } from "@/lib/services/premium";

export function BillingHistory() {
  const records = useBillingHistory();

  if (records.length === 0) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <Receipt className="mx-auto h-6 w-6 text-muted-foreground" />
        <p className="mt-3 font-display text-lg">No billing history yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          When you upgrade, your invoices will quietly appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="glass overflow-hidden rounded-3xl">
      <ul className="divide-y divide-border/50">
        {records.map((r) => (
          <li key={r.id} className="flex items-center gap-4 p-4 sm:p-5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted">
              <Receipt className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{r.description}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(r.date).toLocaleDateString(undefined, {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">${r.amount.toFixed(2)}</p>
              <p className="text-[11px] uppercase tracking-wider text-primary">{r.status}</p>
            </div>
            <button
              className="rounded-full p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="Download invoice"
              title="Download (placeholder)"
            >
              <Download className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
