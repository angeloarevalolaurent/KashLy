import Link from "next/link";
import type { Metadata } from "next";
import { PlusIcon } from "@heroicons/react/24/outline";
import ExpenseSummaryMetrics from "@/components/expenses/ExpenseSummaryMetrics"
import { categories } from "@/src/data/categories";
import { getBudget } from "@/src/services/budgets";
import { formatCurrency } from "@/src/utils";
import AddExpenseButton from "@/components/expenses/AddExpenseButton";
import ModalContainer from "@/components/ui/ModalContainer";
import ExpensesSection from "@/components/expenses/ExpensesSection";
import EmptyBudgetsSkeleton from "@/components/budgets/EmptyBudgetsSkeleton";
import DetailsSkeleton from "@/components/expenses/DetailsSkeleton";

interface BudgetDetailsPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: BudgetDetailsPageProps): Promise<Metadata> {
  const { id } = await params;
  const budget = await getBudget(id);

  const matchedCategory = categories.find(
    (cat) => cat.id === budget.category || cat.icon === budget.category
  );
  const categoryName = matchedCategory?.name ?? budget.category;
  const formattedAmount = formatCurrency(Number(budget.amount));

  return {
    title: `${budget.name} | KashLy`,
    description: `Administra los gastos de "${budget.name}" (${categoryName}) con límite de ${formattedAmount} en KashLy.`,
  };
}

export default async function BudgetDetailsPage({
  params,
}: BudgetDetailsPageProps) {

  const { id } = await params;
  const budget = await getBudget(id);
  console.log(budget);
  
  const matchedCategory = categories.find(
    (cat) => cat.id === budget.category || cat.icon === budget.category
  );


  return (
    <>
    

    <div className="space-y-6">
      {/* Encabezado y acciones */}
      <div className="flex flex-col-reverse items-start justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-center">
        <div className="w-full md:w-auto">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
              Detalle de presupuesto
            </span>

            {matchedCategory && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                <img
                  src={`/icons/icono_${matchedCategory.icon}.svg`}
                  alt={matchedCategory.name}
                  className="h-3.5 w-3.5 object-contain"
                />
                <span>{matchedCategory.name}</span>
              </span>
            )}
          </div>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
            {budget.name}
          </h1>

          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            Administra tus{" "}
            <span className="font-bold text-[#141B2D]">gastos</span> y revisa el
            estado de este presupuesto.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <Link
            href="/admin/budgets"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-[#141B2D] shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none"
          >
            <span aria-hidden="true">←</span>
            <span>Volver</span>
          </Link>

          <AddExpenseButton/>
        </div>
      </div>

     {(budget.expenses?.length ?? 0) > 0 ? (
        <>
         
            {/* Fila superior: Presupuesto asignado, Total gastado y Disponible */}
            <ExpenseSummaryMetrics
              expenses={budget.expenses ?? []}
              budget={budget}
            />

            {/* Siguiente bloque: Gastos registrados + Distribución / Última actividad */}
            <ExpensesSection 
             expenses={budget.expenses ?? []}
             budgetName={budget.name}
            />
          
        
        </>
      ) : (
        <DetailsSkeleton />
      )}
    </div>

    <ModalContainer/>

    </>
  );
}