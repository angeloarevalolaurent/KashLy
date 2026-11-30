import PasswordResetHandler from "@/components/auth/PasswordResetHandler";

export default function NewPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center sm:text-left">
        <span className="inline-flex items-center rounded-full bg-[#47A329]/10 px-3 py-1 text-xs font-extrabold tracking-wider text-[#38881e] uppercase">
          Recuperación de cuenta
        </span>
        <h1 className="text-4xl font-black tracking-tight text-[#141B2D] sm:text-5xl">
          Restablecer Password
        </h1>
      </div>

      <PasswordResetHandler />
    </div>
  );
}