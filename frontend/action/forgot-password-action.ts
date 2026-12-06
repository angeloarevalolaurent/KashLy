"use server"

import { ErrorResponseSchema, ForgotPasswordSchema, SuccessSchema } from "@/src/schemas"

type ActionStateType = {
    errors: {
        email?: string[]
        phone?: string[]
        general?: string[]
    }
    success: string
}

export async function forgotPassword(
    prevState: ActionStateType,
    formData: FormData
): Promise<ActionStateType> {
    const forgotData = {
        channel: formData.get('channel'),
        phone: formData.get('phone') ?? '',
        email: formData.get('email') ?? '',
    }

    const parsed = ForgotPasswordSchema.safeParse(forgotData)

    if (!parsed.success) {
        return {
            errors: parsed.error.flatten().fieldErrors,
            success: '',
        }
    }

    const url = `${process.env.API_URL}/auth/forgot-password`
    const req = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: parsed.data.email || null,
            phone: parsed.data.phone || null,
        }),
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
        success,
    }
}