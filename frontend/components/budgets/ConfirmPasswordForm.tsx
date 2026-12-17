"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { DialogTitle } from "@headlessui/react"
import { useFormState } from "react-dom"
import { deleteBudget } from "@/action/delete-budget-action"
import ErrorMessage from "../ui/ErrorMessage"
import { useCallback, useEffect } from "react"
import { toast } from "react-toastify"


export default function ConfirmPasswordForm() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const deleteBudgetId = +searchParams.get('deleteBudgetId')!

const closeModal = useCallback(() => {
  const hideModal = new URLSearchParams(searchParams.toString());
  hideModal.delete("deleteBudgetId");
  const query = hideModal.toString();
  router.replace(query ? `${pathname}?${query}` : pathname);
}, [searchParams, pathname, router]);


  const deleteBudgetWithPassword = deleteBudget.bind(null, deleteBudgetId)

  const [state, dispatch] = useFormState(deleteBudgetWithPassword,{
    errors:[],
    success:''
  })

  useEffect(() => {
    if (state.success) {
        toast.success(state.success,{
            toastId: 'delete-budget-success'
        })
        closeModal()
    }
  }, [state.success, closeModal])
  

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-200/80 pb-4">
        <p className="text-xs font-extrabold tracking-wider text-red-600 uppercase">
          Acción permanente
        </p>
        <DialogTitle
          as="h3"
          className="text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl"
        >
          Eliminar Presupuesto
        </DialogTitle>
        <p className="text-sm font-medium text-slate-600 sm:text-base">
          Ingresa tu contraseña para{" "}
          <span className="font-bold text-[#141B2D]">
            confirmar la eliminación
          </span>{" "}
          de este presupuesto.
        </p>
      </div>

      {/* Aviso de irreversibilidad */}
      <div className="rounded-xl border border-red-200/90 bg-red-50/70 p-4">
        <p className="text-xs font-semibold leading-relaxed text-red-700 sm:text-sm">
          Un presupuesto eliminado y todos sus gastos asociados no se pueden
          recuperar.
        </p>
      </div>

      <form className="space-y-5" noValidate action={dispatch}>
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-xs font-extrabold tracking-wider text-[#141B2D] uppercase"
          >
            Ingresa tu Password para eliminar
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="Tu contraseña actual"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-colors focus:border-[#47A329] focus:bg-white focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
          />
          {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage> )}
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-red-600 px-5 py-3 text-sm font-extrabold tracking-wide text-white shadow-xs transition-colors hover:bg-red-700 focus:ring-2 focus:ring-red-500/30 focus:outline-none"
          >
            Eliminar Presupuesto
          </button>

          <button
            type="button"
            onClick={closeModal}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#141B2D] transition-colors hover:border-slate-300 hover:bg-slate-50 focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}