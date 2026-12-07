import "server-only"
import { BudgetsAPIResponseSchema } from "../schemas"
import getToken from "../auth/token"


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

