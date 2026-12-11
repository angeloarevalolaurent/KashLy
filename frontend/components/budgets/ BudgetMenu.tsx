"use client"
import { Fragment } from "react"
import Link from "next/link"
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react"
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid"
import { Budget } from "@/src/schemas"
import { useRouter } from "next/navigation"

export default function BudgetMenu({budgetId} : {budgetId : Budget['id']}) {
    const router = useRouter()
  return (
    <>
      <Menu as="div" className="relative flex-none">
        <MenuButton className="-m-1.5 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-[#141B2D] focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none">
          <span className="sr-only">opciones</span>
          <EllipsisVerticalIcon className="h-5 w-5" aria-hidden="true" />
        </MenuButton>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems className="absolute right-0 z-20 mt-2 w-52 origin-top-right rounded-xl border border-slate-200/90 bg-white py-1.5 shadow-lg shadow-slate-200/60 focus:outline-none">
            <MenuItem>
              <Link
                href={`/admin/budgets/${budgetId}`}
                className="block px-3.5 py-2 text-xs font-semibold text-[#141B2D] transition-colors data-focus:bg-emerald-50/80 data-focus:text-[#15803D]"
              >
                Ver Presupuesto
              </Link>
            </MenuItem>
            <MenuItem>
              <Link
                href={`/admin/budgets/${budgetId}/edit`}
                className="block px-3.5 py-2 text-xs font-semibold text-[#141B2D] transition-colors data-focus:bg-slate-100 data-focus:text-[#141B2D]"
              >
                Editar Presupuesto
              </Link>
            </MenuItem>

            <div className="my-1 border-t border-slate-100" />

            <MenuItem>
              <button
                type="button"
                className="block w-full px-3.5 py-2 text-left text-xs font-semibold text-red-600 transition-colors data-focus:bg-red-50 data-focus:text-red-700"
                onClick={ () => router.push(`?deleteBudgetId=${budgetId}`)}
              >
                Eliminar Presupuesto
              </button>
            </MenuItem>
          </MenuItems>
        </Transition>
      </Menu>
    </>
  )
}