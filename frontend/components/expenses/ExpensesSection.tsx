import type { Expense } from "@/src/schemas";
import ExpenseSidebar from "@/components/expenses/ExpenseSidebar";
import ExpenseMenu from "@/components/expenses/ExpenseMenu";
import { formatCurrency, formatDate } from "@/src/utils";
import { ArrowUpRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

interface ExpensesSectionProps {
  expenses: Expense[];
  budgetName?: string;
}

export default function ExpensesSection({
  expenses,
  budgetName = "Presupuesto",
}: ExpensesSectionProps) {
  return (
    <section
      aria-label="Gastos y estadísticas del presupuesto"
      className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
    >
      {/* Columna principal: Gastos Registrados */}
      <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7 xl:col-span-8">
        {/* Encabezado y buscador (fijos arriba) */}
        <div className="flex shrink-0 flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-black tracking-tight text-[#141B2D]">
              Gastos Registrados
            </h2>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 text-xs font-extrabold text-[#15803D] tabular-nums">
              {expenses.length}
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar gasto..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pr-3.5 pl-9 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all focus:border-[#47A329] focus:bg-white focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
            />
          </div>
        </div>

        {/* Contenedor con altura ampliada si hay 1 gasto y scroll interno para listas largas */}
        <div
          className={`mt-2 pr-1.5 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-200 hover:[&::-webkit-scrollbar-thumb]:bg-[#47A329]/50 ${
            expenses.length === 1
              ? "min-h-[240px] overflow-visible pb-24"
              : "max-h-[460px] overflow-y-auto pb-4"
          }`}
        >
          <ul className="divide-y divide-slate-100">
            {expenses.map((expense) => (
              <li
                key={expense.id}
                className="group flex flex-col justify-between gap-3 rounded-xl px-2 py-4 transition-colors hover:bg-[#F8FAFC]/80 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/70 bg-emerald-50/80 text-[#15803D] transition-colors group-hover:border-[#47A329]/40 group-hover:bg-emerald-50">
                    <ArrowUpRightIcon className="h-4 w-4 stroke-[2.25]" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#141B2D]">
                      {expense.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {formatDate(expense.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pl-13.5 sm:justify-end sm:pl-0">
                  <span className="rounded-lg border border-slate-200/70 bg-[#F8FAFC] px-2.5 py-1 text-sm font-black text-[#141B2D] tabular-nums group-hover:bg-white">
                    {formatCurrency(+expense.amount)}
                  </span>

                  <div className="flex items-center gap-1">
                    <ExpenseMenu expenseId={expense.id} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Columna lateral: Distribución del Gasto + Última actividad */}
      <ExpenseSidebar expenses={expenses} budgetName={budgetName} />
    </section>
  );
}