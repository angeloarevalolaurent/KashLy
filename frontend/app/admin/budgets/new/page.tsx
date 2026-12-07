import Link from "next/link"
import { ArrowLeftIcon } from "@heroicons/react/24/outline"
import CreateBudgetForm from "@/components/budgets/CreateBudgetForm"

export default function CreateBudgetPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Presupuestos
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl">
            Nuevo Presupuesto
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Completa los datos para crear un{" "}
            <span className="font-bold text-[#141B2D]">nuevo presupuesto</span>{" "}
            y asignarle una categoría.
          </p>
        </div>

        <Link
          href="/admin/budgets"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#141B2D]"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Volver</span>
        </Link>
      </div>

      {/* Tarjeta contenedora del formulario */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <CreateBudgetForm />
      </div>
    </div>
  )
}