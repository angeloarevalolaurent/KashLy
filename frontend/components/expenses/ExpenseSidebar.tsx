import type { Expense } from "@/src/schemas";
import { getBudget } from "@/src/services/budgets";
import { formatCurrency, formatDate } from "@/src/utils";

interface BudgetExpenseSidebarProps {
  expenses: Expense[];
  budgetName?: string;
}

const SLICE_COLORS = [
  { stroke: "#47A329", dot: "bg-[#47A329]" },
  { stroke: "#EAB308", dot: "bg-amber-500" },
  { stroke: "#0D9488", dot: "bg-teal-600" },
  { stroke: "#0284C7", dot: "bg-sky-600" },
  { stroke: "#7C3AED", dot: "bg-violet-600" },
];

const RADIUS = 62;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default async function ExpenseSidebar({
  expenses,
  budgetName = "Presupuesto",
}: BudgetExpenseSidebarProps) {

  const totalSpent = expenses.reduce((acc, item) => acc + Number(item.amount || 0), 0);

  const slices = expenses.map((expense, index) => {
    const amount = Number(expense.amount || 0);
    const percentage = totalSpent > 0 ? (amount / totalSpent) * 100 : 0;
    const dashLength = totalSpent > 0 ? (amount / totalSpent) * CIRCUMFERENCE : 0;
    const color = SLICE_COLORS[index % SLICE_COLORS.length];

    return {
      id: expense.id,
      name: expense.name,
      amount,
      percentage,
      dashLength,
      color,
    };
  });

  let accumulatedLength = 0;
  const chartSegments = slices.map((slice) => {
    const dashOffset = -accumulatedLength;
    accumulatedLength += slice.dashLength;

    return {
      ...slice,
      dashArray: `${slice.dashLength} ${CIRCUMFERENCE}`,
      dashOffset,
    };
  });

  const latestExpense = expenses.length > 0 ? expenses[expenses.length - 1] : null;

  return (
    <div className="space-y-6 lg:col-span-5 xl:col-span-4">
      {/* Distribución del Gasto */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-black tracking-tight text-[#141B2D]">
          Distribución del Gasto
        </h2>

        <div className="mt-6 flex flex-col items-center">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg
              viewBox="0 0 160 160"
              className="h-44 w-44 -rotate-90"
              role="img"
              aria-label="Distribución porcentual de gastos"
            >
              {/* Fondo base del anillo */}
              <circle
                cx="80"
                cy="80"
                r={RADIUS}
                fill="none"
                stroke="#F1F5F9"
                strokeWidth="16"
              />

              {/* Segmentos por gasto */}
              {totalSpent > 0 &&
                chartSegments.map((segment) => (
                  <circle
                    key={segment.id}
                    cx="80"
                    cy="80"
                    r={RADIUS}
                    fill="none"
                    stroke={segment.color.stroke}
                    strokeWidth="16"
                    strokeDasharray={segment.dashArray}
                    strokeDashoffset={segment.dashOffset}
                    strokeLinecap="butt"
                    className="transition-all duration-300"
                  />
                ))}
            </svg>

            <div className="pointer-events-none absolute flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center shadow-2xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase">
                Gastado
              </span>
              <span className="text-base font-black text-[#141B2D] tabular-nums">
                {formatCurrency(totalSpent)}
              </span>
            </div>
          </div>

          {/* Leyenda de porcentajes */}
          <div className="mt-6 w-full space-y-2.5 text-xs font-semibold text-slate-600">
            {chartSegments.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color.dot}`}
                  />
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="shrink-0 font-bold text-[#141B2D] tabular-nums">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Última actividad */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-black tracking-tight text-[#141B2D]">
          Última actividad
        </h2>

        <ul className="mt-4 space-y-3 text-sm font-medium text-slate-600">
          {latestExpense && (
            <li className="flex items-center justify-between gap-2">
              <span className="truncate">
                Último gasto:{" "}
                <strong className="font-bold text-[#141B2D]">
                  {latestExpense.name}
                </strong>
              </span>
              <span className="shrink-0 text-xs text-slate-400">
                {formatDate(latestExpense.createdAt)}
              </span>
            </li>
          )}

          <li className="flex items-center justify-between gap-2">
            <span className="truncate">
              Presupuesto:{" "}
              <strong className="font-bold text-[#141B2D]">
                {budgetName}
              </strong>
            </span>
            <span className="shrink-0 text-xs text-slate-400">
              {expenses.length} {expenses.length === 1 ? "movimiento" : "movimientos"}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}