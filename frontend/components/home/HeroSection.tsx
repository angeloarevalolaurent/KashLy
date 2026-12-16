import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const SAMPLE_CATEGORIES = [
  { name: "Comida", amount: "$600", share: "32%" },
  { name: "Casa", amount: "$900", share: "48%" },
  { name: "Ahorro", amount: "$375", share: "20%" },
];

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold tracking-wide text-[#15803D] uppercase">
            Control financiero personal y por categorías
          </span>

          <h1 className="text-4xl font-black tracking-tight text-[#141B2D] sm:text-5xl">
            Organiza tus presupuestos y controla cada gasto sin complicarte.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            <strong className="font-bold text-[#141B2D]">KashLy</strong> es tu
            panel para asignar límites por categoría, registrar gastos en
            segundos y visualizar cuánto presupuesto te queda disponible antes de
            pasarte del límite.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#47A329] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#38881e]"
            >
              <span>Empezar gratis</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#141B2D] transition-colors hover:bg-slate-50"
            >
              <span>Ya tengo cuenta</span>
            </Link>
          </div>
        </div>

        {/* Vista previa ilustrativa del dashboard */}
        <div className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
            <div>
              <p className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase">
                Vista previa · Resumen mensual
              </p>
              <p className="mt-1 text-2xl font-black text-[#141B2D] tabular-nums">
                $1,875.00
              </p>
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-[#15803D]">
              3 categorías
            </span>
          </div>

          <div className="mt-5 space-y-3.5">
            {SAMPLE_CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className="rounded-xl border border-slate-200/80 bg-white p-3.5"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#141B2D]">{cat.name}</span>
                  <span className="text-slate-600 tabular-nums">
                    {cat.amount} · {cat.share}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#47A329]"
                    style={{ width: cat.share }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
