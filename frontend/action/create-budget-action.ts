"use server"

import getToken from "@/src/auth/token"
import { DraftBudgetSchema, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"



type ActionState ={
    errors:{
        name?:string[],
        category?:string[],
        amount?:string[]
    },
    success:string
}

export async function createBudget (prevState: ActionState, formData: FormData) {
    
    const budget = DraftBudgetSchema.safeParse( {
        name: formData.get('name')?? "",
        category: formData.get('category')?? "",
        amount: formData.get('amount')?? ""
    })


    if (!budget.success) {
        const fieldErrors = budget.error.flatten().fieldErrors
        console.log("[CREATE BUDGET ERRORS]:", fieldErrors)
        return {
            errors: fieldErrors,
            success: "",
        }
    }

  
    const token = getToken()
    const url = `${process.env.API_URL}/budgets`
    const req = await fetch(url,{
        method: 'POST',
        headers:{
            'Content-type' : 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            name: budget.data.name,
            category: budget.data.category,
            amount: budget.data.amount
        })
    })

    const json = await req.json()

    const success = SuccessSchema.parse(json)
    revalidatePath('/admin/budgets')
    return{
        errors: {},
        success
    }
}