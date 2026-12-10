"use server"

import { Budget } from "@/src/schemas";

type ActionStateType = {
    errors: {
        name?:string[],
        amount?: string[],
        category?: string[],
    },
    success: string
}

export async function editBudget(budgetId: Budget['id']   , prevState:ActionStateType){
    console.log('desde edit', budgetId);
    
    return{
        errors:{},
        success:''
    }
}