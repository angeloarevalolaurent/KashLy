import {
  ExclamationTriangleIcon,
  Squares2X2Icon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import { formatCurrency } from "@/src/utils";
import type { CategorySummaryItem } from "./BudgetsByCategory";

interface DashboardMetricsProps {
  totalAssigned: number;
  budgetsCount: number;
  categoriesSummary: CategorySummaryItem[];
}

export default function DashboardMetrics({
  totalAssigned,
  budgetsCount,
  categoriesSummary,
}: DashboardMetricsProps) {
  const topCategory = categoriesSummary[0];

  return (
    <section
      aria-label="Métricas generales de presupuestos"
      className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
    >
      {/* Presupuesto total asignado */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Presupuesto total asignado
        </p>
        <p className="mt-2.5 text-3xl font-black tracking-tight text-[#141B2D] tabular-nums">
          {formatCurrency(totalAssigned)}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <WalletIcon className="h-4 w-4 shrink-0 text-[#47A329]" />
          <span>
            En {budgetsCount}{" "}
            {budgetsCount === 1 ? "presupuesto" : "presupuestos"}
          </span>
        </div>
      </div>

      {/* Categorías activas */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Categorías activas
        </p>
        <p className="mt-2.5 text-3xl font-black tracking-tight text-[#141B2D] tabular-nums">
          {categoriesSummary.length}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Squares2X2Icon className="h-4 w-4 shrink-0 text-[#47A329]" />
          <span>Rubros organizados en tu cuenta</span>
        </div>
      </div>

      {/* Categoría con mayor asignación */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Mayor asignación
        </p>
        <p className="mt-2.5 truncate text-2xl font-black tracking-tight text-[#47A329] capitalize">
          {topCategory?.category ?? "Sin categoría"}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500 tabular-nums">
          <ExclamationTriangleIcon className="h-4 w-4 shrink-0 text-slate-400" />
          <span>
            {topCategory
              ? `${formatCurrency(topCategory.total)} asignados`
              : "Crea un presupuesto para comenzar"}
          </span>
        </div>
      </div>
    </section>
  );
}
