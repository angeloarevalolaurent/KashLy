import createExpense from "@/action/create-expense-action";
import { DialogTitle } from "@headlessui/react";
import { useParams } from "next/navigation";
import { useFormState } from "react-dom";
import ErrorMessage from "../ui/ErrorMessage";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function AddExpenseForm({closeModal}:{closeModal: () => void}) {

  const {id} = useParams()

  const createExpenseWithBudgetId = createExpense.bind(null, +id)
  
  const [state, dispatch] = useFormState(createExpenseWithBudgetId, {
        errors: {},
        success: ''
    })

     useEffect(() => {
        if(state.success) {
            toast.success(state.success)
            closeModal()
        }
    }, [state, closeModal])

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-200/80 pb-4">
        <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
          Nuevo movimiento
        </p>

        <DialogTitle
          as="h3"
          className="text-2xl font-black tracking-tight text-[#141B2D] sm:text-3xl"
        >
          Agregar Gasto
        </DialogTitle>

        <p className="text-sm font-medium text-slate-500 sm:text-base">
          Llena el formulario y crea un{" "}
          <span className="font-bold text-[#141B2D]">gasto</span> para este
          presupuesto.
        </p>
      </div>

      <form className="space-y-5" noValidate action={dispatch}>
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
          />
          {state.errors.name?.[0] && (
                <ErrorMessage>
                    {state.errors.name[0]}
                </ErrorMessage>
            )}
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
          />
          {state.errors.amount?.[0] && (
              <ErrorMessage>
                  {state.errors.amount[0]}
              </ErrorMessage>
          )}
        </div>

         <input 
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-[#47A329] px-5 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-xs transition-colors hover:bg-[#38881e] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none"
          value='Registrar Gasto'
        />
      </form>
    </div>
  );
}