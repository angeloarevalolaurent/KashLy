"use server"

import getToken from "@/src/auth/token"
import { Budget, DraftExpenseSchema, ErrorResponseSchema, Expense, SuccessSchema } from "@/src/schemas"
import { revalidatePath } from "next/cache"

type BudgetAndExpenseIdType = {
    budgetId: Budget['id']
    expenseId: Expense['id']
}

type ActionStateType = {
    errors: string[]
    success: string
}

export default async function editExpense(
        {budgetId, expenseId} : BudgetAndExpenseIdType, 
        prevState: ActionStateType, 
        formData: FormData 
    ) {

    console.log(budgetId);
    console.log(expenseId);
    
    return {
        errors: [],
        success:""
    }
}