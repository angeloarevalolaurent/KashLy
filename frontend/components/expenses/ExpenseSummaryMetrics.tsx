import { CheckCircleIcon, WalletIcon } from "@heroicons/react/24/outline";

export default function ExpenseSummaryMetrics() {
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
          $0.00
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

        <p className="mt-2.5 text-3xl font-black tracking-tight text-[#141B2D] tabular-nums">
          $0.00
        </p>

        <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-1/2 rounded-full bg-[#47A329] transition-all duration-300" />
        </div>

        <p className="mt-2.5 text-xs font-semibold text-slate-500 tabular-nums">
          <span className="font-bold text-slate-600">0.0%</span> consumido ·{" "}
          <span>0 gastos</span>
        </p>
      </div>

      {/* 3. Disponible */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
          Disponible
        </p>

        <p className="mt-2.5 text-3xl font-black tracking-tight text-[#47A329] tabular-nums">
          $0.00
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-500">
          <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#47A329]" />
          <span>Fondo restante para gastar</span>
        </div>
      </div>
    </section>
  );
}