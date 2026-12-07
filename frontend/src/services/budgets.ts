import { cookies } from "next/headers"
import { BudgetsAPIResponseSchema } from "../schemas"


export async function getUserBudgets(){
  const token = cookies().get('KashLy_TOOKEN')?.value
  const url = `${process.env.API_URL}/budgets`
  const req = await fetch(url, {
    headers:{
      'Authorization': `Bearer ${token}`
    }
  })

  const json = await req.json()
  const budgets = BudgetsAPIResponseSchema.parse(json)
  //console.log(budgets);
  
  return budgets
}

