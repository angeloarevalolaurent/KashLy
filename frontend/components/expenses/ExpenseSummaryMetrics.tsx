import type { Budget, Expense } from "@/src/schemas";
import { formatCurrency } from "@/src/utils";
import {
  BanknotesIcon,
  CheckCircleIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";

interface MetricsProps {
  budget: Budget;
  expenses: Expense[];
}

export default function ExpenseSummaryMetrics({
  budget,
  expenses,
}: MetricsProps) {
  
  const budgetAmount = Number(budget.amount || 0);
  const totalExpense = expenses.reduce(
    (acc, item) => acc + Number(item.amount || 0),
    0
  );

  const availableAmount = budgetAmount - totalExpense;
  const isOverBudget = availableAmount < 0;

  const rawPercentage =budgetAmount > 0 ? (totalExpense / budgetAmount) * 100 : 0;
  const barWidthPercentage = Math.min(Math.max(rawPercentage, 0), 100);
  const formattedPercentage = `${rawPercentage.toFixed(1)}%`;

  return (
    <section
      aria-label="Resumen del presupuesto"
      className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
    >
      {/* 1. Presupuesto Asignado */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Presupuesto asignado
        </p>

        <p className="mt-2.5 text-3xl font-black tracking-tight text-[#141B2D] tabular-nums">
          {formatCurrency(budgetAmount)}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <WalletIcon className="h-4 w-4 shrink-0 text-[#47A329]" />
          <span>Límite total establecido</span>
        </div>
      </div>

      {/* 2. Total Gastado + Barra de Progreso */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Total gastado
        </p>

        <p
          className={`mt-2.5 text-3xl font-black tracking-tight tabular-nums ${
            isOverBudget ? "text-rose-600" : "text-[#141B2D]"
          }`}
        >
          {formatCurrency(totalExpense)}
        </p>

        <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isOverBudget ? "bg-rose-500" : "bg-[#47A329]"
            }`}
            style={{ width: `${barWidthPercentage}%` }}
          />
        </div>

        <p className="mt-2.5 text-xs font-semibold text-slate-500 tabular-nums">
          <span className="font-bold text-slate-700">
            {formattedPercentage}
          </span>{" "}
          consumido ·{" "}
          <span>
            {expenses.length} {expenses.length === 1 ? "gasto" : "gastos"}
          </span>
        </p>
      </div>

      {/* 3. Disponible */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Disponible
        </p>

        <p
          className={`mt-2.5 text-3xl font-black tracking-tight tabular-nums ${
            isOverBudget ? "text-rose-600" : "text-[#47A329]"
          }`}
        >
          {formatCurrency(availableAmount)}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
          {isOverBudget ? (
            <>
              <BanknotesIcon className="h-4 w-4 shrink-0 text-rose-500" />
              <span className="text-rose-600">Límite excedido</span>
            </>
          ) : (
            <>
              <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#47A329]" />
              <span>Fondo restante para gastar</span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}