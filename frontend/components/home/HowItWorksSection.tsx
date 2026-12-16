import {
  ChartPieIcon,
  FolderIcon,
  ReceiptPercentIcon,
} from "@heroicons/react/24/outline";

const STEPS = [
  {
    title: "1. Crea presupuestos por categoría",
    description:
      "Define montos para comida, casa, ahorro, ocio, salud o suscripciones y mira el peso de cada rubro.",
    Icon: FolderIcon,
  },
  {
    title: "2. Registra tus gastos al instante",
    description:
      "Asocia cada gasto a su presupuesto correspondiente para llevar un control claro de lo gastado frente a lo asignado.",
    Icon: ReceiptPercentIcon,
  },
  {
    title: "3. Visualiza tu avance en el panel",
    description:
      "Revisa métricas generales, barras de progreso y accesos rápidos desde un dashboard claro y directo.",
    Icon: ChartPieIcon,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-xl">
        <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
          Cómo funciona
        </p>
        <h2 className="mt-1 text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl">
          Todo lo que necesitas para mantener tus finanzas en orden
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {STEPS.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#47A329]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-[#141B2D]">
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
