"use server"

import getToken from "@/src/auth/token";
import { Budget, DraftBudgetSchema } from "@/src/schemas";

type ActionStateType = {
    errors: {
        name?:string[],
        amount?: string[],
        category?: string[],
    },
    success: string
}

export async function editBudget(budgetId: Budget['id']   , prevState:ActionStateType, formData: FormData){
    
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

    
    return{
        errors:{},
        success:''
    }
}