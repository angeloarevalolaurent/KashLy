import { formatCurrency } from "@/src/utils";

export interface CategorySummaryItem {
  category: string;
  count: number;
  total: number;
}

interface BudgetsByCategoryProps {
  categoriesSummary: CategorySummaryItem[];
  totalAssigned: number;
}

export default function BudgetsByCategory({
  categoriesSummary,
  totalAssigned,
}: BudgetsByCategoryProps) {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-black tracking-tight text-[#141B2D]">
            Presupuestos por categoría
          </h2>
          <p className="text-xs text-slate-500">
            Peso de cada categoría sobre tu monto total asignado.
          </p>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#15803D] tabular-nums">
          {categoriesSummary.length}{" "}
          {categoriesSummary.length === 1 ? "categoría" : "categorías"}
        </span>
      </div>

      {categoriesSummary.length > 0 ? (
        <div className="mt-5 space-y-4">
          {categoriesSummary.map((item) => {
            const sharePct =
              totalAssigned > 0
                ? Math.min(Math.max((item.total / totalAssigned) * 100, 0), 100)
                : 0;

            return (
              <div
                key={item.category}
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#15803D] capitalize">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {item.count}{" "}
                      {item.count === 1 ? "presupuesto" : "presupuestos"}
                    </span>
                  </div>

                  <div className="text-right tabular-nums">
                    <p className="text-sm font-black text-[#141B2D]">
                      {formatCurrency(item.total)}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-500">
                      {sharePct.toFixed(1)}% del total
                    </p>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-[#47A329] transition-all duration-300"
                    style={{ width: `${sharePct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-[#F8FAFC] p-6 text-center">
          <p className="text-sm font-bold text-[#141B2D]">
            No hay categorías registradas todavía
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Al crear presupuestos con categoría aparecerán agrupados aquí.
          </p>
        </div>
      )}
    </section>
  );
}
