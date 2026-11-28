import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      {/* Encabezado y acción principal */}
      <div className="flex flex-col-reverse items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="w-full md:w-auto">
          <h1 className="text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
            Mis Presupuestos
          </h1>
          <p className="mt-2 text-lg font-bold text-slate-600 sm:text-xl">
            Maneja y administra tus{" "}
            <span className="text-[#F29D18]">presupuestos</span>
          </p>
        </div>

        <Link
          href="/admin/budget/new"
          className="w-full rounded-xl bg-[#47A329] px-5 py-3 text-center text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#38881e] md:w-auto"
        >
          Crear Presupuesto
        </Link>
      </div>

      
    </div>
  );
}