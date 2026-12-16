import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

const QUICK_LINKS = [
  {
    href: "/admin/budgets/new",
    label: "Crear nuevo presupuesto",
    highlight: true,
  },
  {
    href: "/admin/budgets",
    label: "Administrar presupuestos",
    highlight: false,
  },
  {
    href: "/admin/profile/settings",
    label: "Ajustes de perfil",
    highlight: false,
  },
  {
    href: "/admin/profile/password",
    label: "Cambiar contraseña",
    highlight: false,
  },
];

export default function QuickActions() {
  return (
    <aside className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs lg:col-span-4 lg:self-start">
      <div>
        <h2 className="text-lg font-black tracking-tight text-[#141B2D]">
          Acciones rápidas
        </h2>
        <p className="text-xs text-slate-500">
          Atajos frecuentes para tu cuenta y presupuestos.
        </p>
      </div>

      <div className="space-y-2.5 pt-1">
        {QUICK_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-bold text-[#141B2D] transition-colors ${
              item.highlight
                ? "border-slate-200/80 bg-[#F8FAFC] hover:border-[#47A329]/50 hover:bg-emerald-50/40"
                : "border-slate-200/80 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white"
            }`}
          >
            <span>{item.label}</span>
            <ArrowRightIcon
              className={`h-4 w-4 ${
                item.highlight ? "text-[#47A329]" : "text-slate-400"
              }`}
            />
          </Link>
        ))}
      </div>
    </aside>
  );
}
