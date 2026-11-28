import type { Metadata } from "next";
import { ConfirmAccountForm } from "@/components/auth/ConfirmAccountForm";

export const metadata: Metadata = {
  title: "Kashly - Confirma tu Cuenta",
  description:
    "Ingresa el código de confirmación enviado a tu correo electrónico para activar tu cuenta en Kashly.",
};

export default function ConfirmAccountPage() {
  return (
    <>
      <h1 className="font-black text-5xl md:text-6xl text-[#141B2D] tracking-tight">
        Confirma tu cuenta
      </h1>

      <p className="text-2xl md:text-3xl font-bold text-slate-600 mt-2">
        Ingresa el código que recibiste{" "}
        <span className="text-[#F29D18]">por email</span>
      </p>

      <ConfirmAccountForm />
    </>
  );
}