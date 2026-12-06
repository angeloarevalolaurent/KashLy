"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MagnifyingGlassIcon,
  BellIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import Logo from "@/components/ui/Logo";
import { User } from "@/src/schemas";
import { logout } from "@/action/logout-user-action";

const routeLabels: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/budgets": "Presupuestos",
  "/admin/expenses": "Gastos",
  "/admin/statistics": "Estadísticas",
  "/admin/history": "Historial",
  "/admin/profile": "Mi perfil",
  "/admin/settings": "Configuración",
};

interface AdminTopbarProps {
  onOpenMobileMenu: () => void;
  user: User
}

export default function AdminTopbar({onOpenMobileMenu,user}: AdminTopbarProps) {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const currentSection =
    routeLabels[pathname] ??
    (pathname.startsWith("/admin/budgets")
      ? "Presupuestos"
      : pathname.startsWith("/admin/expenses")
        ? "Gastos"
        : "Panel");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Izquierda: botón móvil + Logo/Nombre + Breadcrumbs */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Abrir menú lateral"
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-2 text-[#141B2D] transition-colors hover:border-[#47A329] hover:text-[#47A329] lg:hidden"
          >
            <Bars3Icon className="h-5 w-5" />
          </button>

          <Link
            href="/admin"
            className="flex shrink-0 items-center gap-2.5 rounded-xl bg-[#ffffff] px-3 py-1.5 text-white shadow-sm transition-transform hover:scale-[1.01]"
          >
            <div className="h-7 w-24 overflow-hidden flex items-center">
              <Logo />
            </div>
            
          </Link>

          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="hidden items-center gap-1.5 text-sm md:flex"
          >
            <Link
              href="/admin"
              className="font-semibold text-slate-500 transition-colors hover:text-[#141B2D]"
            >
              Kashly
            </Link>
            <ChevronRightIcon className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg bg-[#47A329]/10 px-2.5 py-0.5 font-bold text-[#38881e]">
              {currentSection}
            </span>
          </nav>
        </div>

        {/* Centro: Buscador */}
        <div className="hidden max-w-md flex-1 lg:block">
          <label htmlFor="admin-global-search" className="sr-only">
            Buscar presupuestos o gastos
          </label>
          <div className="relative">
            <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="admin-global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar presupuestos o gastos..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 pr-4 pl-10 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 focus:outline-none"
            />
          </div>
        </div>

        {/* Derecha: Notificaciones + Avatar y Menú Desplegable */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Notificaciones */}
          <div ref={notificationsRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setProfileMenuOpen(false);
              }}
              aria-label="Notificaciones"
              className="relative rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5 text-[#141B2D] transition-colors hover:border-[#F29D18] hover:text-[#d9880c]"
            >
              <BellIcon className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#F29D18] ring-2 ring-white" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-black tracking-wide text-[#141B2D] uppercase">
                    Notificaciones
                  </span>
                  <span className="rounded-full bg-[#F29D18]/15 px-2 py-0.5 text-[11px] font-bold text-[#d9880c]">
                    2 nuevas
                  </span>
                </div>
                <ul className="space-y-2 text-xs">
                  <li className="rounded-xl bg-[#F8FAFC] p-2.5 text-slate-600">
                    <p className="font-bold text-[#141B2D]">
                      Presupuesto mensual activo
                    </p>
                    <p className="mt-0.5 text-slate-500">
                      Revisa tus límites disponibles antes de registrar gastos.
                    </p>
                  </li>
                  <li className="rounded-xl bg-[#F8FAFC] p-2.5 text-slate-600">
                    <p className="font-bold text-[#141B2D]">
                      Resumen listo
                    </p>
                    <p className="mt-0.5 text-slate-500">
                      Tus estadísticas financieras están actualizadas.
                    </p>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Avatar + Menú Desplegable */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] py-1.5 pr-3 pl-1.5 text-left transition-colors hover:border-[#47A329] hover:bg-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#47A329] to-[#38881e] text-xs font-black text-white shadow-sm">
                {initials}
              </span>
              <div className="hidden sm:block">
                <p className="text-xs font-extrabold text-[#141B2D] leading-tight">
                  {user.name}
                </p>
                <p className="text-[11px] font-medium text-slate-500 leading-tight">
                  Cuenta activa
                </p>
              </div>
              <ChevronDownIcon className="h-4 w-4 text-slate-400" />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                <div className="border-b border-slate-100 px-3 py-2.5">
                  <p className="text-xs font-black text-[#141B2D]">
                    {user.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {user.email || user.phone }
                  </p>
                </div>

                <div className="mt-1 space-y-1">
                  <Link
                    href="/admin/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#F8FAFC] hover:text-[#141B2D]"
                  >
                    <UserCircleIcon className="h-4 w-4 text-[#47A329]" />
                    Mi perfil
                  </Link>
                  <Link
                    href="/admin/settings"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#F8FAFC] hover:text-[#141B2D]"
                  >
                    <Cog6ToothIcon className="h-4 w-4 text-[#F29D18]" />
                    Configuración
                  </Link>
                </div>

                  <div className="mt-1 border-t border-slate-100 pt-1">
                    <button
                      type="button"
                      onClick={async () => await logout()}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-bold text-rose-600 transition-colors hover:bg-rose-50"
                    >
                      <ArrowRightOnRectangleIcon className="h-4 w-4" />
                      <span>Cerrar sesión</span>
                    </button>
                  </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}