import { Check, Minus } from "lucide-react";

type Cell = boolean | string;

interface Row {
  feature: string;
  free: Cell;
  premium: Cell;
  family: Cell;
}

const ROWS: Row[] = [
  { feature: "Core lessons & Qur'an reader", free: true, premium: true, family: true },
  { feature: "Prayer, dhikr & duʿā tracking", free: true, premium: true, family: true },
  { feature: "Community feed access", free: "Read & post", premium: "Full", family: "Full" },
  { feature: "AI Teacher conversations", free: "5 / day", premium: "Unlimited", family: "Unlimited" },
  { feature: "Advanced learning paths", free: false, premium: true, family: true },
  { feature: "Premium study circles", free: false, premium: true, family: true },
  { feature: "Premium challenges", free: false, premium: true, family: true },
  { feature: "Downloadable lessons", free: false, premium: true, family: true },
  { feature: "Advanced analytics", free: false, premium: true, family: true },
  { feature: "Premium themes", free: false, premium: true, family: true },
  { feature: "Household members", free: "1", premium: "1", family: "Up to 6" },
  { feature: "Family progress dashboard", free: false, premium: false, family: true },
  { feature: "Parental learning controls", free: false, premium: false, family: true },
];

function renderCell(v: Cell) {
  if (typeof v === "string") return <span className="text-sm">{v}</span>;
  return v ? (
    <Check className="mx-auto h-4 w-4 text-primary" />
  ) : (
    <Minus className="mx-auto h-4 w-4 text-muted-foreground/50" />
  );
}

export function ComparisonTable() {
  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left">
          <thead>
            <tr className="border-b border-border/50 text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-4 font-medium">Feature</th>
              <th className="px-5 py-4 text-center font-medium">Seeker</th>
              <th className="px-5 py-4 text-center font-medium">Premium</th>
              <th className="px-5 py-4 text-center font-medium">Family</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr
                key={row.feature}
                className={i % 2 === 0 ? "bg-background/20" : ""}
              >
                <td className="px-5 py-3.5 text-sm font-medium">{row.feature}</td>
                <td className="px-5 py-3.5 text-center">{renderCell(row.free)}</td>
                <td className="px-5 py-3.5 text-center">{renderCell(row.premium)}</td>
                <td className="px-5 py-3.5 text-center">{renderCell(row.family)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
