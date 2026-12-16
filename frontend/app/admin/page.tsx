import Link from "next/link";
import { FolderOpenIcon, PlusIcon } from "@heroicons/react/24/outline";
import { getUserBudgets } from "@/src/services/budgets";
import { categories } from "@/src/data/categories";
import { Budget } from "@/src/schemas";
import QuickActions from "@/components/admin/QuickActions";
import BudgetsByCategory from "@/components/admin/BudgetsByCategory";
import DashboardMetrics from "@/components/admin/DashboardMetrics";

function resolveCategoryName(rawCategory?: string | null): string {
  const value = rawCategory?.trim();
  if (!value) return "General";

  const matched = categories.find(
    (cat) =>
      String(cat.id).toLowerCase() === value.toLowerCase() ||
      cat.icon?.toLowerCase() === value.toLowerCase() ||
      cat.name.toLowerCase() === value.toLowerCase()
  );

  return matched?.name ?? value;
}

export default async function AdminDashboardPage() {
  const budgets = (await getUserBudgets()) as Budget[];

  const totalAssigned = budgets.reduce(
    (acc, budget) => acc + (Number(budget.amount) || 0),
    0
  );

  // Agrupar presupuestos por el nombre resuelto de la categoría
  const categoryMap = new Map<
    string,
    { category: string; count: number; total: number }
  >();

  for (const budget of budgets) {
    const categoryName = resolveCategoryName(budget.category);
    const key = categoryName.toLowerCase();
    const amount = Number(budget.amount) || 0;

    const current = categoryMap.get(key);
    if (current) {
      current.count += 1;
      current.total += amount;
    } else {
      categoryMap.set(key, {
        category: categoryName,
        count: 1,
        total: amount,
      });
    }
  }

  const categoriesSummary = Array.from(categoryMap.values()).sort(
    (a, b) => b.total - a.total
  );

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Panel de control
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl">
            Resumen de Presupuestos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Revisa tus presupuestos por categoría, su distribución y accede a
            tus atajos principales.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin/budgets"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#141B2D] shadow-2xs transition-colors hover:bg-slate-50"
          >
            <FolderOpenIcon className="h-4 w-4 text-slate-500" />
            <span>Ver todos</span>
          </Link>

          <Link
            href="/admin/budgets/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#47A329] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#38881e]"
          >
            <PlusIcon className="h-5 w-5 stroke-[2.2]" />
            <span>Nuevo Presupuesto</span>
          </Link>
        </div>
      </div>

      {/* KPIs principales */}
      <DashboardMetrics
        totalAssigned={totalAssigned}
        budgetsCount={budgets.length}
        categoriesSummary={categoriesSummary}
      />

      {/* Grid principal: Presupuestos por categoría + Acciones rápidas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Columna principal (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          <BudgetsByCategory
            categoriesSummary={categoriesSummary}
            totalAssigned={totalAssigned}
          />
        </div>

        {/* Columna lateral: Acciones rápidas (4 cols) */}
        <QuickActions />
      </div>
    </div>
  );
}
