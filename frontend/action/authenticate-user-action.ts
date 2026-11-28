"use server"

import { ErrorResponseSchema, LoginSchema } from "@/src/schemas";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type ActionStateType = {
    errors: {
        email?: string[],
        password?: string[],
        general?: string[]
    }
}


export async function authenticate (prevState:ActionStateType ,formData: FormData): Promise<ActionStateType> {

    const loginCredentials = {
        email: formData.get('email'),
        password:formData.get('password')
    }

    const auth = LoginSchema.safeParse(loginCredentials)

    if (!auth.success) {
        return{
            errors: auth.error.flatten().fieldErrors,
           
        }
    }

    const url = `${process.env.API_URL}/auth/login`
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        }, 
        body: JSON.stringify({
            password: auth.data.password,
            email: auth.data.email
        })
    })

    const json = await req.json()    
    console.log(req.ok);
    console.log(json);
    if (!req.ok) {
        const {error} = ErrorResponseSchema.parse(json)
        return{
            errors: {
                general: [error]
            }
        }
    }

    cookies().set({
        name: 'KashLy_TOOKEN',
        value: json,
        httpOnly: true,
        path:'/'
    })

    redirect('/admin')
}