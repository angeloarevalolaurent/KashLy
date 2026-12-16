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



/*** LOGIN ***/
const normalizePhone = (value: string) =>
    value.replace(/[\s()-]/g, '').trim()

export const LoginSchema = z
    .object({
        channel: z.enum(['phone', 'email']).optional(),
        phone: z
            .string()
            .trim()
            .transform(normalizePhone)
            .optional()
            .or(z.literal('')),
        email: z
            .string()
            .trim()
            .toLowerCase()
            .optional()
            .or(z.literal('')),
        password: z
            .string()
            .min(1, { message: 'El Password no puede ir vacio' }),
    })
    .superRefine((data, ctx) => {
        const hasPhone = Boolean(data.phone)
        const hasEmail = Boolean(data.email)

        if (!hasPhone && !hasEmail) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: [data.channel === 'email' ? 'email' : 'phone'],
                message:
                    data.channel === 'email'
                        ? 'El Email es obligatorio'
                        : 'El Teléfono es obligatorio',
            })
            return
        }

        if (hasPhone && !/^\+[1-9]\d{6,14}$/.test(data.phone!)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['phone'],
                message: 'Teléfono no válido',
            })
        }

        if (hasEmail && !z.string().email().safeParse(data.email).success) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['email'],
                message: 'Email no válido',
            })
        }
    })


/*** USER ***/
export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email().nullable().optional(),
  phone: z.string().nullable().optional(),
})

export type User = z.infer<typeof UserSchema>;



export const ForgotPasswordSchema = z
    .object({
        channel: z.enum(['phone', 'email']).optional(),
        phone: z
            .string()
            .trim()
            .transform(normalizePhone)
            .optional()
            .or(z.literal('')),
        email: z
            .string()
            .trim()
            .toLowerCase()
            .optional()
            .or(z.literal('')),
    })
    .superRefine((data, ctx) => {
        const hasPhone = Boolean(data.phone)
        const hasEmail = Boolean(data.email)

        if (!hasPhone && !hasEmail) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: [data.channel === 'email' ? 'email' : 'phone'],
                message:
                    data.channel === 'email'
                        ? 'El Email es obligatorio'
                        : 'El Teléfono es obligatorio',
            })
            return
        }

        if (hasPhone && !/^\+[1-9]\d{6,14}$/.test(data.phone!)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['phone'],
                message: 'Teléfono no válido',
            })
        }

        if (hasEmail && !z.string().email().safeParse(data.email).success) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['email'],
                message: 'Email no válido',
            })
        }
    })


export const ResetPasswordSchema = z.object({
        password: z.string()
                .min(8, {message: 'El Password debe ser de al menos 8 caracteres'}),
        password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
        message: "Los Passwords no son iguales",
        path: ["password_confirmation"]
});




export const DraftBudgetSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "El Nombre del Presupuesto es Obligatorio" })
    .min(3, { message: "El Nombre del Presupuesto debe tener al menos 3 caracteres" }),
  category: z
    .string()
    .trim()
    .min(1, { message: "La Categoría es Obligatoria" }),
  amount: z.coerce
    .number({ message: "Cantidad no válida" })
    .finite({ message: "Cantidad no válida" })
    .min(10, { message: "La Cantidad debe ser mayor o igual a 10" }),
})


export const ExpenseAPIResponseSchema = z.object({
        id: z.number(),
        name: z.string(),
        amount: z.string(),
        createdAt: z.string(),
        updatedAt: z.string(),
        budgetId: z.number()
})

export const BudgetAPIResponseSchema = z.object({
        id: z.number(),
        name: z.string(),
        amount: z.string(),
        category:z.string(),
        userId: z.number(),
        createdAt: z.string(),
        updatedAt: z.string(),
        expenses: z.array(ExpenseAPIResponseSchema).optional()
})
export type Budget = z.infer<typeof BudgetAPIResponseSchema>
export const BudgetsAPIResponseSchema = z.array(BudgetAPIResponseSchema.omit({ expenses: true }))



export const PasswordValidationSchema = z
  .string()
  .min(1, { message: "El Password es obligatorio" })
  .min(8, { message: "El Password debe ser de al menos 8 caracteres" })



export const DraftExpenseSchema = z.object({
        name: z.string().min(1, { message: 'El nombre del gasto es obligatorio' }),
        amount: z.coerce.number().min(1, { message: 'Cantidad no válida' })
})


export const UpdatePasswordSchema = z.object({
        current_password: z.string().min(1, { message: 'El Password no puede ir vacio' }),
        password: z.string()
                .min(8, { message: 'El Nuevo Password debe ser de al menos 8 caracteres' }),
        password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
        message: "Los Passwords no son iguales",
        path: ["password_confirmation"]
});

export const ProfileFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, { message: "Tu Nombre no puede ir vacio" }),
    channel: z.enum(["phone", "email"]).optional(),
    email: z
      .string()
      .trim()
      .email({ message: "Email no válido" })
      .optional()
      .or(z.literal("")),
    phone: z
      .string()
      .trim()
      .regex(e164PhoneRegex, {
        message: "Teléfono no válido. Usa formato internacional (ej. +51987654321)",
      })
      .optional()
      .or(z.literal("")),
  })

export const ErrorResponseSchema = z.object({
        error: z.string()
})
export const SuccessSchema = z.string().min(1, {message: 'Válor no válido'})

export type Profile = z.infer<typeof ProfileFormSchema>
export type Expense = z.infer<typeof ExpenseAPIResponseSchema>
export type DraftExpense = z.infer<typeof DraftExpenseSchema>