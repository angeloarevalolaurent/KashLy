import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/solid";



export default async function AdminDashboardPage() {

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Panel de control
          </p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl">
            Resumen de Presupuestos
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Administra tus límites de gasto, revisa tu saldo disponible y accede
            a tus presupuestos.
          </p>
        </div>

        <Link
          href="/admin/budgets"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#47A329] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#38881e]"
        >
          <ArrowRightIcon className="h-5 w-5" />
          <span>Nuevo Presupuesto</span>
        </Link>
      </div>

    
    </div>
  );
}