import Link from "next/link";
import { PlusIcon } from "@heroicons/react/24/outline";
import { getUserBudgets } from "@/src/services/budgets";
import EmptyBudgetsSkeleton from "@/components/budgets/EmptyBudgetsSkeleton";
import BudgetCard from "@/components/budgets/BudgetCard";
import DeleteBudgetModal from "@/components/budgets/DeleteBudgetModal";

export default async function BudgetPage() {
  const budgets = await getUserBudgets();

  return (
    <div className="space-y-8">
      {/* Encabezado y acción principal */}
      <div className="flex flex-col-reverse items-start justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-center">
        <div className="w-full md:w-auto">
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Administración financiera
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
            Mis Presupuestos
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            Maneja y administra tus{" "}
            <span className="font-bold text-[#141B2D]">presupuestos</span> y
            mantén el control de tus límites.
          </p>
        </div>

        <Link
          href="/admin/budgets/new"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#47A329] px-5 py-3 text-center text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#38881e] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none md:w-auto"
        >
          <PlusIcon className="h-4 w-4 stroke-[2.5]" />
          <span>Crear Presupuesto</span>
        </Link>
      </div>

      {/* Área de presupuestos o esqueleto vacío */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        {budgets.length > 0 ? (
          <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {budgets.map((budget) => (
              <BudgetCard key={budget.id} budget={budget} />
            ))}
          </div>
          <DeleteBudgetModal/>
          </>
          
        ) : (
          <EmptyBudgetsSkeleton />
        )}
      </div>
    </div>
  );
}