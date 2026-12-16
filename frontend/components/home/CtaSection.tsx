import Link from "next/link";
import { ArrowRightIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

export default function CtaSection() {
  return (
    <section
      id="beneficios"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-8 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
            <ShieldCheckIcon className="h-4 w-4" />
            <span>Tu espacio personal en KashLy</span>
          </div>
          <h2 className="text-xl font-black tracking-tight text-[#141B2D] sm:text-2xl">
            Listo para tomar el control de tu presupuesto?
          </h2>
          <p className="text-sm text-slate-600">
            Crea tu cuenta o inicia sesión para acceder a tu panel de
            administración.
          </p>
        </div>

        <Link
          href="/auth/register"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#141B2D] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800"
        >
          <span>Ir a registro</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
