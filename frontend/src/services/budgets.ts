import "server-only"
import { BudgetAPIResponseSchema, BudgetsAPIResponseSchema } from "../schemas"
import getToken from "../auth/token"
import { cache } from "react"
import { notFound } from "next/navigation"


export async function getUserBudgets(){
  const token = getToken()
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


export const getBudget = cache(async (budgetId: string) => {
  const token = await getToken()
  const url = `${process.env.API_URL}/budgets/${budgetId}`
  const req = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!req.ok) {
    notFound()
  }

  const json = await req.json()
   console.log(req.ok);
  console.log(json);
  return BudgetAPIResponseSchema.parse(json)
})