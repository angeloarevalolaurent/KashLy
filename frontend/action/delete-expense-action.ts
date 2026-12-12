"use server"

import getToken from "@/src/auth/token"
import { Budget, ErrorResponseSchema, Expense, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

type BudgetAndExpenseIdType = {
    budgetId: Budget['id']
    expenseId: Expense['id']
}

type ActionStateType = {
    errors: string[]
    success: string
}

export default async function deleteExpense(
        {budgetId, expenseId} : BudgetAndExpenseIdType,  
        prevState: ActionStateType
    ) {
        
    console.log('desde delete');
    
    return {
        errors: [],
        success:''
    }
}