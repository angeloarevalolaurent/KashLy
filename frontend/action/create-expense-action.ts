"use server"

import getToken from "@/src/auth/token"
import { DraftExpenseSchema, ErrorResponseSchema, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"


type ActionStateType = {
    errors:{
        name?: string[],
        amount?: string[],
        general?: string[]
    }
    success: string
}

export default async function createExpense(budgetId: number, prevState: ActionStateType, formData: FormData): Promise<ActionStateType> {
   
    const expenseData = {
        name: formData.get('name'),
        amount: formData.get('amount')
    }

    const expense = DraftExpenseSchema.safeParse(expenseData)
    
    if (!expense.success) {
        const fieldErrors = expense.error.flatten().fieldErrors
        console.log("[CREATE BUDGET ERRORS]:", fieldErrors)
        return {
            errors: fieldErrors,
            success: "",
        }
    }

    const token = getToken()
      const url = `${process.env.API_URL}/budgets/${budgetId}/expenses`
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
        },
        body: JSON.stringify({
            name: expense.data.name,
            amount: expense.data.amount
        })
    })

    const json = await req.json()

    if (!req.ok) {
        const parsedError = ErrorResponseSchema.safeParse(json)
        return {
            errors: {
                general: [parsedError.data?.error || 'Hubo un error al solicitar el código'],
            },
            success: '',
        }
    }

    const success = SuccessSchema.parse(json)
    revalidatePath(`/admin/budgets/${budgetId}`)
    return {
        errors:{},
        success
    }
}