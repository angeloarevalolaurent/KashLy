import { z } from "zod"

const e164PhoneRegex = /^\+[1-9]\d{7,14}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const RegisterSchema = z.object({
    email: z.string()
        .trim()
        .optional()
        .or(z.literal("")),

    phone: z.string()
        .trim()
        .optional()
        .or(z.literal("")),

    name: z.string()
        .trim()
        .min(1, { message: "El nombre es obligatorio" })
        .min(3, { message: "El nombre debe tener al menos 3 caracteres" }),

    password: z.string()
        .min(1, { message: "La contraseña es obligatoria" })
        .min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),

    password_confirmation: z.string()
        .min(1, { message: "Debes confirmar tu contraseña" }),
})
.refine((data) => data.password === data.password_confirmation, {
    message: "Las contraseñas no coinciden",
    path: ["password_confirmation"],
})
.superRefine((data, ctx) => {
    const cleanEmail = data.email?.trim() ?? ""
    const cleanPhone = data.phone?.trim() ?? ""

    if (!cleanEmail && !cleanPhone) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "El teléfono no puede ir vacío, coloca un número",
            path: ["phone"],
        })
        return
    }

    if (cleanEmail && !emailRegex.test(cleanEmail)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "El email no es válido, coloca un email",
            path: ["email"],
        })
    }

    if (cleanPhone && !e164PhoneRegex.test(cleanPhone)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Número de teléfono no válido, incluye el código de país (ej. +51987654321)",
            path: ["phone"],
        })
    }
})

export const TokenSchema = z.string({ message: 'Token no válido' })
        .length(6, { message: 'Token no válido' })




export const LoginSchema = z.object({
        email: z.string()
                .min(1, {message: 'El Email es Obligatorio'})
                .email( {message: 'Email no válido'}),
        password: z.string()
                .min(1, {message: 'El Password no puede ir vacio'})
})


export const UserSchema = z.object({
        id: z.number(),
        name: z.string(),
        email: z.string().email()
})

export type User = z.infer<typeof UserSchema>;



export const ForgotPasswordSchema = z.object({
    email: z.string()   
            .min(1, {message: 'El Email es Obligatorio'})
            .email( {message: 'Email no válido'}),
    })


export const ResetPasswordSchema = z.object({
        password: z.string()
                .min(8, {message: 'El Password debe ser de al menos 8 caracteres'}),
        password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
        message: "Los Passwords no son iguales",
        path: ["password_confirmation"]
});

export const ErrorResponseSchema = z.object({
        error: z.string()
})
export const SuccessSchema = z.string().min(1, {message: 'Válor no válido'})