import { useParams, useSearchParams } from "next/navigation";
import { DialogTitle } from "@headlessui/react";
import { useFormState } from "react-dom";
import deleteExpense from "@/action/delete-expense-action";
import { useEffect } from "react";
import { toast } from "react-toastify";

type DeleteExpenseForm = {
  closeModal: () => void
}

export default function DeleteExpenseForm({ closeModal }: DeleteExpenseForm) {
  const { id: budgetId } = useParams()
  const searchParams = useSearchParams()
  const expenseId = searchParams.get('deleteExpenseId')!

  const deleteExpenseWithBudgetId = deleteExpense.bind(null, {
    budgetId: +budgetId,
    expenseId: +expenseId
  })
  const [state, dispatch] = useFormState(deleteExpenseWithBudgetId, {
    errors: [],
    success: ''
  })

  useEffect(() => {
    if(state.success) {
      toast.success(state.success)
      closeModal()
    }
  }, [state, closeModal])

  useEffect(() => {
    if(!Number.isInteger(+budgetId) || !Number.isInteger(+expenseId)) {
      closeModal()
    }
  }, [budgetId, closeModal, expenseId])

return (
   
    <>
     <div className="space-y-6">
  {/* Encabezado del modal */}
  <div className="border-b border-slate-200/80 pb-4 pr-8">
    <p className="text-xs font-extrabold tracking-wider text-red-600 uppercase">
      Acción irreversible
    </p>
    <DialogTitle
      as="h3"
      className="mt-1 text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl"
    >
      Eliminar Gasto
    </DialogTitle>
    <p className="mt-1.5 text-sm font-medium text-slate-500">
      Confirma para eliminar,{" "}
      <span className="font-bold text-[#141B2D]">el gasto</span> seleccionado de
      este presupuesto.
    </p>
  </div>

  {/* Tarjeta de advertencia y acciones */}
  <div className="space-y-6 rounded-2xl border border-red-200/80 bg-white p-6 shadow-xs sm:p-7">
    <div className="rounded-xl border border-red-100 bg-red-50/70 px-4 py-3.5">
      <p className="text-sm font-semibold text-red-900">
        Un gasto eliminado no se puede recuperar
      </p>
      <p className="mt-0.5 text-xs font-medium text-red-700/90">
        Se actualizará el total gastado y el saldo disponible del presupuesto al
        confirmar.
      </p>
    </div>

    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={closeModal}
        className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-extrabold tracking-wider text-slate-600 uppercase transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#141B2D] focus:ring-2 focus:ring-slate-200 focus:outline-none sm:w-auto"
      >
        Cancelar
      </button>

      <button
        type="button"
        onClick={() => dispatch()}
        className="w-full cursor-pointer rounded-xl bg-red-600 px-6 py-3 text-xs font-extrabold tracking-wider text-white uppercase shadow-xs transition-colors hover:bg-red-700 focus:ring-2 focus:ring-red-600/30 focus:outline-none sm:w-auto"
      >
        Eliminar
      </button>
    </div>
  </div>
</div>
    </>
)
}
