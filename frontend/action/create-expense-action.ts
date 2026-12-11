"use server"

import { DraftExpenseSchema } from "@/src/schemas"


type ActionStateType = {
    errors:{
        name?: string[],
        amount?: string[]
    }
    success: string
}

export default async function createExpense(budgetId: number, prevState: ActionStateType, formData: FormData) {
   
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

    return {
        errors:{},
        success:''
    }
}