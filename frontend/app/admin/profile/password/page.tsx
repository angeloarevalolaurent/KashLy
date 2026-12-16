import { KeyIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import ChangePasswordForm from "@/components/profile/ChangePasswordForm";

export default async function PasswordPage() {
  return (
    <section className="mx-auto max-w-4xl space-y-6 py-2">
      {/* Encabezado de sección */}
      <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Seguridad de la cuenta
          </p>
          <h1 className="text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
            Cambiar Password
          </h1>
          <p className="text-sm font-medium text-slate-600 sm:text-base">
            Actualiza tu{" "}
            <span className="font-bold text-[#141B2D]">contraseña</span> para
            mantener protegida tu cuenta en CashTrackr.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-bold text-[#141B2D]">
          <ShieldCheckIcon className="h-4 w-4 text-[#47A329]" />
          <span>Protección activa</span>
        </div>
      </div>

      {/* Contenedor del formulario */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#47A329]/10 text-[#47A329]">
            <KeyIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#141B2D]">
              Credenciales de acceso
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Ingresa tu contraseña actual y define una nueva clave segura.
            </p>
          </div>
        </div>

        <ChangePasswordForm />
      </div>
    </section>
  );
}