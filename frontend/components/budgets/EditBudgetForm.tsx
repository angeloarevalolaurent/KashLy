"use client"
import { editBudget } from "@/action/edit-budget-action";
import { categories } from "@/src/data/categories";
import type { Budget } from "@/src/schemas";
import { useFormState } from "react-dom";
import ErrorMessage from "../ui/ErrorMessage"
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface EditBudgetFormProps {
  budget: Budget;
}

export default function EditBudgetForm({ budget }: EditBudgetFormProps) {
    const router = useRouter()
    const editBudgetWithId = editBudget.bind(null, budget.id)
    const [state, dispatch] = useFormState(editBudgetWithId,{
        errors:{},
        success:''
    })
  


     useEffect(()=>{
        if (state.success) {
            toast.success(state.success)
            router.push('/admin/budgets')
        }
    },[state, router])

    return (
    <form className="space-y-6" noValidate action={dispatch}>
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="block text-xs font-extrabold tracking-wider text-[#141B2D] uppercase"
        >
          Nombre Presupuesto
        </label>
        <input
          id="name"
          type="text"
          name="name"
          defaultValue={budget.name}
          placeholder="Ej. Mercado mensual"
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
          Cantidad Presupuesto
        </label>
        <input
          id="amount"
          type="number"
          name="amount"
          defaultValue={budget.amount}
          placeholder="Ej. 500"
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 tabular-nums transition-colors focus:border-[#47A329] focus:bg-white focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
        />
        {state.errors.amount?.[0] && (
                <ErrorMessage>
                    {state.errors.amount[0]}
                </ErrorMessage>
         )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="category"
          className="block text-xs font-extrabold tracking-wider text-[#141B2D] uppercase"
        >
          Categoría
        </label>
        <select
          id="category"
          name="category"
          defaultValue={budget.category}
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#141B2D] transition-colors focus:border-[#47A329] focus:bg-white focus:ring-2 focus:ring-[#47A329]/20 focus:outline-none"
        >
          <option value="" >
            -- Selecciona una categoría --
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {state.errors.category?.[0] && (
                <ErrorMessage>
                    {state.errors.category[0]}
                </ErrorMessage>
        )}
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer rounded-xl bg-[#47A329] px-5 py-3.5 text-sm font-extrabold tracking-wide text-white uppercase shadow-xs transition-colors hover:bg-[#38881e] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none"
      >
        Guardar Cambios
      </button>
    </form>
  );
}