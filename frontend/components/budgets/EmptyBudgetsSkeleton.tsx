import Link from "next/link";
import { PlusIcon } from "@heroicons/react/24/outline";

 
 export default function EmptyBudgetsSkeleton() {
  return (
    <div className="space-y-6">
      {/* Mensaje de estado vacío */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-[#141B2D]">
            Aún no tienes presupuestos registrados
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Así se verán tus tarjetas una vez que crees tu primer presupuesto.
          </p>
        </div>
        <Link
          href="/admin/budgets/new"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#141B2D] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800"
        >
          <PlusIcon className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>Crear el primero</span>
        </Link>
      </div>

      {/* Esqueleto gris uno al lado de otro */}
      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-slate-200/80 bg-slate-100/80 p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-5 w-24 rounded-full bg-slate-200" />
              <div className="h-7 w-7 rounded-lg bg-slate-200" />
            </div>

            <div className="mt-4 space-y-2">
              <div className="h-5 w-2/3 rounded-md bg-slate-200" />
              <div className="h-7 w-1/2 rounded-md bg-slate-200" />
            </div>

            <div className="mt-5 space-y-2">
              <div className="h-2 w-full rounded-full bg-slate-200" />
              <div className="flex justify-between">
                <div className="h-3 w-20 rounded bg-slate-200" />
                <div className="h-3 w-16 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
