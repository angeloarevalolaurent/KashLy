"use client";

import { useEffect, type ComponentType, type SVGProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  WalletIcon,
  ReceiptPercentIcon,
  ChartBarIcon,
  ClockIcon,
  BellAlertIcon,
  FlagIcon,
  DocumentTextIcon,
  UserIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { User } from "@/src/schemas";
import { logout } from "@/action/logout-user-action";

type HeroIcon = ComponentType<SVGProps<SVGSVGElement>>;

interface NavItem {
  name: string;
  href: string;
  icon: HeroIcon;
  description?: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
  variant?: "primary" | "secondary";
}

const navGroups: NavGroup[] = [
  {
    id: "finanzas",
    label: "Finanzas",
    variant: "primary",
    items: [
      {
        name: "Dashboard",
        href: "/admin",
        icon: HomeIcon,
        description: "Resumen general",
      },
      {
        name: "Presupuestos",
        href: "/admin/budgets",
        icon: WalletIcon,
        description: "Crear y gestionar",
      },
      {
        name: "Gastos",
        href: "/admin/expenses",
        icon: ReceiptPercentIcon,
        description: "Registrar movimientos",
      },
      {
        name: "Estadísticas",
        href: "/admin/statistics",
        icon: ChartBarIcon,
        description: "Gráficos y evolución",
      },
    ],
  },
  {
    id: "productividad",
    label: "Productividad",
    variant: "primary",
    items: [
      {
        name: "Recordatorios",
        href: "/admin/reminders",
        icon: BellAlertIcon,
        description: "Fechas límite y vencimientos",
      },
      {
        name: "Metas",
        href: "/admin/goals",
        icon: FlagIcon,
        description: "Objetivos de ahorro y logros",
      },
      {
        name: "Notas",
        href: "/admin/notes",
        icon: DocumentTextIcon,
        description: "Apuntes y cotizaciones",
      },
    ],
  },
  {
    id: "actividad",
    label: "Actividad",
    variant: "primary",
    items: [
      {
        name: "Historial",
        href: "/admin/history",
        icon: ClockIcon,
        description: "Registros y movimientos generales",
      },
    ],
  },
  {
    id: "cuenta",
    label: "Cuenta",
    variant: "secondary",
    items: [
      {
        name: "Mi perfil",
        href: "/admin/profile",
        icon: UserIcon,
      },
      {
        name: "Configuración",
        href: "/admin/settings",
        icon: Cog6ToothIcon,
      },
    ],
  },
];

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobileMenu: () => void;
  user: User;
}

export default function AdminSidebar({
  mobileOpen,
  onCloseMobileMenu,
  user,
}: AdminSidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseMobileMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, onCloseMobileMenu]);

  const isRouteActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <aside className="flex h-full w-64 flex-col justify-between bg-[#F7F8FA] px-3.5 py-5 text-slate-800">
      <div className="space-y-4">
        {/* Cabecera móvil */}
        <div className="flex items-center justify-between px-2 lg:hidden">
          <span className="text-xs font-extrabold tracking-wider text-slate-400 uppercase">
            Navegación
          </span>
          <button
            type="button"
            onClick={onCloseMobileMenu}
            aria-label="Cerrar menú lateral"
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Grupos de navegación */}
        {navGroups.map((group, index) => {
          const isSecondary = group.variant === "secondary";

          return (
            <div key={group.id}>
              {index > 0 && <div className="my-4 border-t border-slate-200/80" />}

              <p className="mb-2 px-3 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                {group.label}
              </p>

              <nav
                aria-label={`Menú de ${group.label.toLowerCase()}`}
                className="space-y-1"
              >
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isRouteActive(item.href);

                  const linkClasses = isSecondary
                    ? active
                      ? "bg-[#111827] font-bold text-white shadow-sm shadow-slate-900/10"
                      : "font-semibold text-slate-600 hover:bg-white hover:text-slate-900"
                    : active
                      ? "bg-[#111827] font-bold text-white shadow-sm shadow-slate-900/10"
                      : "font-semibold text-slate-600 hover:bg-white hover:text-slate-900";

                  const iconClasses = isSecondary
                    ? active
                      ? "text-[#F29D18]"
                      : "text-slate-400 group-hover:text-slate-700"
                    : active
                      ? "text-[#4ADE80]"
                      : "text-slate-400 group-hover:text-[#15803D]";

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobileMenu}
                      aria-current={active ? "page" : undefined}
                      title={item.description}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${linkClasses}`}
                    >
                      <Icon
                        className={`h-5 w-5 shrink-0 transition-colors ${iconClasses}`}
                      />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          );
        })}
      </div>

      {/* Cerrar sesión */}
      <div className="mt-6 border-t border-slate-200/80 pt-4">
        <button
          type="button"
          onClick={async () => await logout()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5 shrink-0" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Sidebar fijo en escritorio */}
      <div className="hidden lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-slate-200/80">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {sidebarContent}
        </div>
      </div>

      {/* Drawer móvil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/35 backdrop-blur-xs"
            onClick={onCloseMobileMenu}
          />
          <div className="relative z-50 flex h-full w-64 max-w-[80vw] shadow-xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}