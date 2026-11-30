import { useRouter } from "next/navigation"
import { resetPassword } from "@/action/reset-password-action"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"


export default function ResetPasswordForm({token}: {token: string}) {
    const router = useRouter()

    const resetPasswordWithToken = resetPassword.bind(null, token)
    const [state, dispatch] = useFormState(resetPasswordWithToken, {
        errors: [],
        success: ''
    })

    useEffect(()=> {
        if (state.errors) {
            state.errors.forEach(error=>{
                toast.error(error)
            })
        }
        if (state.success) {
           toast.success(state.success,{
            onClose: () => {
              router.push('/auth/login')
            },
            onClick: () => {
              router.push('/auth/login')
            },
          })
        }
    },[state])

  return (
    <form
      action={dispatch}
      className="mt-10 space-y-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="password"
          className="text-sm font-extrabold tracking-wide text-[#141B2D] uppercase"
        >
          Password
        </label>

        <input
          id="password"
          type="password"
          placeholder="Password de Registro"
          className="w-full rounded-xl border-2 border-slate-200 bg-[#F8FAFC] p-3.5 text-base font-medium text-[#141B2D] placeholder:text-slate-400 transition-all hover:border-slate-300 focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 focus:outline-none"
          name="password"
        />
      </div>

      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="password_confirmation"
          className="text-sm font-extrabold tracking-wide text-[#141B2D] uppercase"
        >
          Repetir Password
        </label>

        <input
          id="password_confirmation"
          type="password"
          placeholder="Repite Password de Registro"
          className="w-full rounded-xl border-2 border-slate-200 bg-[#F8FAFC] p-3.5 text-base font-medium text-[#141B2D] placeholder:text-slate-400 transition-all hover:border-slate-300 focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 focus:outline-none"
          name="password_confirmation"
        />
      </div>

      <input
        type="submit"
        value="Guardar Password"
        className="block w-full cursor-pointer rounded-xl bg-[#47A329] p-3.5 text-center text-base font-black tracking-wide text-white shadow-sm transition-colors hover:bg-[#38881e] focus:ring-4 focus:ring-[#47A329]/25 focus:outline-none"
      />
    </form>
  );
}