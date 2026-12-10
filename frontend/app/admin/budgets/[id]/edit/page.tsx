
import { getBudget } from "@/src/services/budgets";




export default async function EditBudgetPage({params}: {params: {id: string}}) {
    const {id} = params
     const budget = await getBudget(id)

  return (
    <div>EditBudgetPage a {budget.name}</div>
  )
}