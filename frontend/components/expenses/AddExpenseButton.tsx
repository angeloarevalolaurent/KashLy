"use client"

import { PlusIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"

export default function AddExpenseButton() {

    const router = useRouter()
  return (
    <button
        type="button"
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#47A329] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#38881e] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none"
        onClick={() => router.push(location.pathname + '?addExpense=true&showModal=true')}
    >
         <PlusIcon className="h-4 w-4 stroke-[2.5]" />
         <span>Agregar Gasto</span>
    </button>
  )
}