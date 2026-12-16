import { UserCircleIcon, IdentificationIcon } from "@heroicons/react/24/outline";
import ProfileForm from "@/components/profile/ProfileForm";
import { verifySession } from "@/src/auth/dal";

export default async function EditProfilePage() {
  const {user} = await verifySession()
  return (
    <section className="mx-auto max-w-4xl space-y-6 py-2">
      {/* Encabezado de sección */}
      <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Ajustes de cuenta
          </p>
          <h1 className="text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
            Actualizar Perfil
          </h1>
          <p className="text-sm font-medium text-slate-600 sm:text-base">
            Aquí puedes cambiar los datos de tu{" "}
            <span className="font-bold text-[#141B2D]">perfil</span> en
            CashTrackr.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-bold text-[#141B2D]">
          <IdentificationIcon className="h-4 w-4 text-[#47A329]" />
          <span>Datos personales</span>
        </div>
      </div>

      {/* Contenedor del formulario */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#47A329]/10 text-[#47A329]">
            <UserCircleIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#141B2D]">
              Información básica
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Actualiza tu nombre visible y tu correo electrónico de contacto.
            </p>
          </div>
        </div>

        <ProfileForm
          user={user}
        />
      </div>
    </section>
  );
}