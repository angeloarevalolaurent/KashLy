"use server"

import { DraftBudgetSchema } from "@/src/schemas"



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

  
    console.log(!budget.success);
    


    return{
        errors: {},
        success:''
    }
}