
import Link from 'next/link';
import { getBudget } from "@/src/services/budgets";
import EditBudgetForm from '@/components/budgets/EditBudgetForm';
import { Metadata } from 'next';

export async function generateMetadata({params}:{params:{id:string}}): Promise<Metadata>{

  const budget = await getBudget(params.id)

  return{
    title:`Editar ${budget.name} | KashLy`,
    description: `KashLy - ${budget.name}`
  }

}


export default async function EditBudgetPage({params}: {params: {id: string}}) {
    const {id} = params
     const budget = await getBudget(id)

  return (
    <>
    <div className="space-y-8">
      {/* Encabezado y acción de regreso */}
      <div className="flex flex-col-reverse items-start justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-center">
        <div className="w-full md:w-auto">
          <p className="text-xs font-extrabold tracking-wider text-[#47A329] uppercase">
            Administración financiera
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-[#141B2D] sm:text-4xl">
            Editar Presupuesto:{" "}
            <span className="text-[#47A329]">{budget.name}</span>
          </h1>
          <p className="mt-1.5 text-sm font-medium text-slate-500 sm:text-base">
            Modifica los campos y actualiza tu{" "}
            <span className="font-bold text-[#141B2D]">presupuesto</span> cuando lo
            necesites.
          </p>
        </div>

        <Link
          href="/admin/budgets"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-bold text-[#141B2D] shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 focus:ring-2 focus:ring-[#47A329]/30 focus:outline-none md:w-auto"
        >
          <span aria-hidden="true">←</span>
          <span>Volver</span>
        </Link>
      </div>

      {/* Contenedor del formulario de edición */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        {/* Aquí irá tu formulario de edición */}
        <EditBudgetForm
          budget = {budget}
        />
      </div>
    </div>
    </>
  )
}