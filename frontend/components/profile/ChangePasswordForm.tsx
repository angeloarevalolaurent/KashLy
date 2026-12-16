"use client"



import { useFormState } from "react-dom"
import { useEffect, useRef } from "react"
import { toast } from "react-toastify"
import { updatePassword } from "@/action/update-password-acton"
import ErrorMessage from "../ui/ErrorMessage"

export default function ChangePasswordForm() {

    const ref = useRef<HTMLFormElement>(null)
    const [state, dispatch ] = useFormState(updatePassword, {
        errors: {},
        success: ''
    })


    useEffect(() => {
        if(state.success) {
            toast.success(state.success)
            ref.current?.reset()
        }
    }, [state])
  return (
    <form className="space-y-6 text-[#141B2D]" noValidate
        action={dispatch}
        ref={ref}
    >
       
      <div className="flex flex-col gap-2">
        <label
          htmlFor="current_password"
          className="text-sm font-extrabold tracking-wide text-[#141B2D]"
        >
          Password Actual
        </label>
        <input
          id="current_password"
          type="password"
          name="current_password"
          placeholder="Ingresa tu contraseña actual"
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all outline-none focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15"
        />
        {state.errors.current_password?.[0] && (
                <ErrorMessage>
                    {state.errors.current_password[0]}
                </ErrorMessage>
         )}
      </div>

      <div className="grid grid-cols-1 gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="password"
            className="text-sm font-extrabold tracking-wide text-[#141B2D]"
          >
            Nuevo Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Crea una nueva contraseña"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all outline-none focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15"
          />
          {state.errors.password?.[0] && (
                <ErrorMessage>
                    {state.errors.password[0]}
                </ErrorMessage>
         )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="password_confirmation"
            className="text-sm font-extrabold tracking-wide text-[#141B2D]"
          >
            Repetir Password
          </label>
          <input
            id="password_confirmation"
            type="password"
            name="password_confirmation"
            placeholder="Repite la nueva contraseña"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all outline-none focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15"
          />
          {state.errors.password_confirmation?.[0] && (
                <ErrorMessage>
                    {state.errors.password_confirmation[0]}
                </ErrorMessage>
         )}
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="block w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#47A329] to-[#38881e] p-3.5 text-base font-black tracking-wide text-white shadow-lg shadow-[#47A329]/25 transition-all hover:from-[#3d8f22] hover:to-[#2e7217] active:scale-[0.99]"
        >
          Cambiar Password
        </button>
      </div>
    </form>
  )
}