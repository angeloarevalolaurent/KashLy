"use server"

import getToken from "@/src/auth/token";
import { Budget, DraftBudgetSchema, ErrorResponseSchema, SuccessSchema } from "@/src/schemas";
import { revalidatePath } from "next/cache";

type ActionStateType = {
    errors: {
        name?:string[],
        amount?: string[],
        category?: string[],
        general?: string
    },
    success: string
}

export async function editBudget(budgetId: Budget['id'], prevState:ActionStateType, formData: FormData): Promise<ActionStateType>{
    
    const budgetData = {
        name: formData.get('name')?? "",
        amount: formData.get('amount')?? "",
        category: formData.get('category')?? ""
    }
    
    const budget = DraftBudgetSchema.safeParse(budgetData)

    if (!budget.success) {
        const fieldErrors = budget.error.flatten().fieldErrors
        console.log("[CREATE BUDGET ERRORS]:", fieldErrors)
        return {
            errors: fieldErrors,
            success: "",
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/budgets/${budgetId}`

    const req = await fetch(url,{
        method: 'PUT',
        headers:{
            'Content-Type': 'application/json',
            'Authorization':`Bearer ${token}`
        },
        body:JSON.stringify({
            name: budget.data.name,
            amount: budget.data.amount,
            category: budget.data.category
        })
    })

    const json = await req.json()

    if (!req.ok) {
        const error = ErrorResponseSchema.parse(json)
        return{
            errors:{
                general: error.error
            },
            success:''
        }
    }

    const success = SuccessSchema.parse(json)

    revalidatePath('/admin/budgets')
    return{
        errors:{},
        success
    }
}