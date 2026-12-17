
import editExpense from "@/action/edit-expense-action";
import { DraftExpense } from "@/src/schemas";
import { DialogTitle } from "@headlessui/react";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
import ErrorMessage from "../ui/ErrorMessage";

export default function EditExpenseForm({ closeModal }: { closeModal: () => void }) {
  const [expense, setExpense] = useState<DraftExpense>()
  const {id: budgetId} = useParams()

  const searchParams = useSearchParams()
  const expenseId = searchParams.get('editExpenseId')!
  const editExpenseWithBudgetId = editExpense.bind(null, {
    budgetId: +budgetId,
    expenseId: +expenseId 
  })
  const [state, dispatch] = useFormState(editExpenseWithBudgetId, {
    errors: [],
    success: ''
  })
  
  useEffect(()=>{
    const url = `${process.env.NEXT_PUBLIC_URL}/admin/api/budgets/${budgetId}/expenses/${expenseId}`
    fetch(url)
      .then(res => res.json())
      .then(data => setExpense(data))
  },[budgetId, expenseId])
  
  useEffect(() => {
    if (state.errors.length) {
      state.errors.forEach((error) => {
        toast.error(error);
      });
    }
    if (state.success) {
      toast.success(state.success);
      closeModal();
    }
  }, [state, closeModal]);
  return (
    <div className="space-y-6">
      {/* Encabezado del modal */}
      <div className="border-b border-slate-200/80 pb-4 pr-8">
        <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
          Actualizar movimiento
        </p>
        <DialogTitle
          as="h3"
          className="mt-1 text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl"
        >
          Editar Gasto
        </DialogTitle>
        <p className="mt-1.5 text-sm font-medium text-slate-500">
          Edita los detalles de un{" "}
          <span className="font-bold text-[#141B2D]">gasto</span> registrado en
          este presupuesto.
        </p>
      </div>

      {/* Formulario */}
      <form
      action={dispatch}
        className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7"
        noValidate
      >
         {state.errors.map(error => <ErrorMessage key={error}>{error}</ErrorMessage>)}
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="block text-xs font-extrabold tracking-wider text-[#141B2D] uppercase"
          >
            Nombre Gasto
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Ej. Bebidas y postres"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-colors focus:border-[#47A329] focus:bg-white focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
            defaultValue={expense?.name}
         />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="amount"
            className="block text-xs font-extrabold tracking-wider text-[#141B2D] uppercase"
          >
            Cantidad Gasto
          </label>
          <input
            id="amount"
            type="number"
            name="amount"
            placeholder="0.00"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 tabular-nums transition-colors focus:border-[#47A329] focus:bg-white focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
            defaultValue={expense?.amount}
          />
        </div>

        {/* Acciones */}
        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={closeModal}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-extrabold tracking-wider text-slate-600 uppercase transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-[#141B2D] focus:ring-2 focus:ring-slate-200 focus:outline-none sm:w-auto"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-[#47A329] px-6 py-3 text-xs font-extrabold tracking-wider text-white uppercase shadow-xs transition-colors hover:bg-[#38881e] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none sm:w-auto"
          >
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
}