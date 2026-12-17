import Link from "next/link";
import { categories } from "@/src/data/categories";
import { formatCurrency, formatDate } from "@/src/utils";
import type { Budget } from "@/src/schemas";
import BudgetMenu from "@/components/budgets/ BudgetMenu";
import Image from "next/image";

interface BudgetCardProps {
  budget: Budget;
}

export default function BudgetCard({ budget }: BudgetCardProps) {
  const infoCategory = categories.find(
    (cat) => cat.id === budget.category || cat.icon === budget.category
  );

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#47A329]/50 hover:bg-white hover:shadow-md hover:shadow-slate-200/60">
      <div>
        {/* Fila superior: categoría y menú de acciones */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3 py-1 text-xs font-bold text-[#15803D]">
            {infoCategory && (
              <Image
                src={`/icons/icono_${infoCategory.icon}.svg`}
                alt={infoCategory.name}
                className="h-3.5 w-3.5 object-contain"
              />
            )}
            <span>{infoCategory?.name ?? budget.category}</span>
          </span>

          <div className="shrink-0">
            <BudgetMenu budgetId={budget.id} />
          </div>
        </div>

        {/* Nombre y monto principal */}
        <div className="mt-4">
          <Link
            href={`/admin/budgets/${budget.id}`}
            className="block truncate text-lg font-extrabold tracking-tight text-[#141B2D] transition-colors group-hover:text-[#38881e]"
          >
            {budget.name}
          </Link>

          <p className="mt-1.5 text-2xl font-black tracking-tight text-[#141B2D] tabular-nums">
            {formatCurrency(Number(budget.amount))}
          </p>
        </div>
      </div>

      {/* Pie de tarjeta: última actualización y acceso al detalle */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5">
        <p className="text-xs font-medium text-slate-500">
          Actualizado:{" "}
          <span className="font-bold text-slate-700">
            {formatDate(budget.updatedAt)}
          </span>
        </p>

        <Link
          href={`/admin/budgets/${budget.id}`}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#47A329] transition-transform group-hover:translate-x-0.5"
        >
          <span>Detalle</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}