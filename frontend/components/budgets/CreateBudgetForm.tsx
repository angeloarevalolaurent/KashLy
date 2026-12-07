"use client"

import { categories } from "@/src/data/categories"

export default function CreateBudgetForm() {
  return (
    <form className="space-y-6" noValidate>
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="block text-xs font-extrabold tracking-wider text-[#141B2D] uppercase"
        >
          Nombre Presupuesto
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Nombre del Presupuesto"
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-colors focus:border-[#47A329] focus:bg-white focus:outline-none"
        />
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
          defaultValue=""
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] transition-colors focus:border-[#47A329] focus:bg-white focus:outline-none"
        >
          <option value="" disabled>
            Selecciona una categoría
          </option>
            {categories.map(category =>
                <option key={category.id} value={category.id}>
                    {category.name}
                </option>
            )}
        </select>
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
          name="amount"
          type="number"
          placeholder="Cantidad Presupuesto"
          className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-colors focus:border-[#47A329] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-[#47A329] px-5 py-3.5 text-sm font-extrabold tracking-wide text-white uppercase shadow-xs transition-colors hover:bg-[#38881e] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none cursor-pointer"
      >
        Crear Presupuesto
      </button>
    </form>
  )
}