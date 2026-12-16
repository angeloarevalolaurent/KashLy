"use server"

import getToken from "@/src/auth/token"
import { ErrorResponseSchema, SuccessSchema, UpdatePasswordSchema } from "@/src/schemas"

type ActionStateType = {
    errors: {
        current_password?:string[],
        password?:string[],
        password_confirmation?:string[],
        general?:string[]
    }
    success: string
}

export async function updatePassword(prevState: ActionStateType, formData: FormData):Promise<ActionStateType> {
    
    const userPassword = UpdatePasswordSchema.safeParse({
        current_password: formData.get('current_password'),
        password: formData.get('password'),
        password_confirmation: formData.get('password_confirmation'),
    })

    if(!userPassword.success) {
        return {
            errors: userPassword.error.flatten().fieldErrors,
            success: ''
        }
    }

    const token = getToken()
    const url = `${process.env.API_URL}/auth/update-password`
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            current_password: userPassword.data.current_password,
            password: userPassword.data.password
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

    return {
        errors: {},
        success
    }
}