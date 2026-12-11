export default function DetailsSkeleton() {
  return (
    <div
      aria-label="Sin gastos registrados en este presupuesto"
      className="space-y-6"
    >
      {/* Fila superior: Presupuesto asignado, Total gastado y Disponible */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {/* 1. Presupuesto Asignado */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <p className="text-xs font-extrabold tracking-wider text-slate-400 uppercase">
            Presupuesto asignado
          </p>
          <div className="mt-3 h-8 w-28 rounded-lg bg-slate-100" />
          <p className="mt-4 text-xs font-medium text-slate-400">
            Monto inicial definido para el presupuesto
          </p>
        </div>

        {/* 2. Total Gastado + Barra de Progreso */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <p className="text-xs font-extrabold tracking-wider text-slate-400 uppercase">
            Total gastado
          </p>
          <p className="mt-3 text-2xl font-black text-[#141B2D] tabular-nums">
            $0.00
          </p>
          <div className="mt-4 h-2 w-full rounded-full bg-slate-100">
            <div className="h-2 w-0 rounded-full bg-[#47A329]" />
          </div>
          <p className="mt-3 text-xs font-medium text-slate-400">
            Sin gastos registrados todavía (0%)
          </p>
        </div>

        {/* 3. Disponible */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
          <p className="text-xs font-extrabold tracking-wider text-slate-400 uppercase">
            Disponible
          </p>
          <div className="mt-3 h-8 w-28 rounded-lg bg-emerald-50" />
          <p className="mt-4 text-xs font-bold text-[#15803D]">
            100% del presupuesto disponible
          </p>
        </div>
      </section>

      {/* Bloque inferior: Gastos registrados + Distribución / Última actividad */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Columna principal: Gastos Registrados */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7 xl:col-span-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-extrabold text-[#141B2D]">
                Gastos registrados
              </h2>
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-100 px-2 text-xs font-bold text-slate-600">
                0
              </span>
            </div>

            <div className="flex h-9 w-full items-center rounded-xl border border-slate-200/70 bg-[#F8FAFC] px-3 text-xs font-medium text-slate-400 sm:w-64">
              Sin gastos para filtrar
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm font-bold text-[#141B2D]">
              Aún no hay gastos registrados
            </p>
            <p className="mt-1 max-w-sm text-xs font-medium text-slate-500">
              Agrega tu primer gasto a este presupuesto para ver el listado, el
              avance y el desglose.
            </p>
          </div>
        </div>

        {/* Columna lateral: Distribución del Gasto + Última actividad */}
        <div className="space-y-6 lg:col-span-5 xl:col-span-4">
          {/* Distribución del Gasto */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-base font-extrabold text-[#141B2D]">
              Distribución del gasto
            </h2>

            <div className="mt-6 flex flex-col items-center text-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-8 border-slate-100 bg-white">
                <div className="flex flex-col items-center justify-center gap-1">
                  <span className="text-[11px] font-bold tracking-wide text-slate-400 uppercase">
                    Gastado
                  </span>
                  <span className="text-base font-black text-[#141B2D]">0%</span>
                </div>
              </div>

              <p className="mt-5 text-xs font-medium text-slate-500">
                No hay gastos para calcular la distribución de este presupuesto.
              </p>
            </div>
          </div>

          {/* Última actividad */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-base font-extrabold text-[#141B2D]">
              Última actividad
            </h2>

            <p className="mt-4 text-xs font-medium text-slate-500">
              Todavía no se ha registrado ningún movimiento en este presupuesto.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}