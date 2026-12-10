import Link from "next/link"

export default function NotFound() {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-xs">
      <div className="space-y-4">
        <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
          Presupuestos
        </p>
        <h1 className="text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
          No Encontrado
        </h1>
        <p className="text-base font-medium text-slate-600">
          El presupuesto que intentas consultar{" "}
          <span className="font-bold text-[#141B2D]">no existe</span> o no
          tienes acceso a él.
        </p>
        <div className="pt-2">
          <Link
            href="/admin/budgets"
            className="inline-flex items-center justify-center rounded-xl bg-[#47A329] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#38881e]"
          >
            Ir a Presupuestos
          </Link>
        </div>
      </div>
    </div>
  )
}