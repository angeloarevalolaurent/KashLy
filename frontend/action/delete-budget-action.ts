"use server"

import { revalidatePath } from "next/cache"
import getToken from "@/src/auth/token"
import {
  Budget,
  ErrorResponseSchema,
  PasswordValidationSchema,
  SuccessSchema,
} from "@/src/schemas"

type ActionStateType = {
  errors: string[]
  success: string
}

export async function deleteBudget(
  budgetId: Budget["id"],
  prevState: ActionStateType,
  formData: FormData
): Promise<ActionStateType> {
  const currentPassword = PasswordValidationSchema.safeParse(
    formData.get("password")
  )

  if (!currentPassword.success) {
    return {
      errors: currentPassword.error.issues.map((issue) => issue.message),
      success: "",
    }
  }

  const token = await getToken()

  // 1. Verificar contraseña del usuario
  const checkPasswordUrl = `${process.env.API_URL}/auth/check-password`
  const checkReq = await fetch(checkPasswordUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password: currentPassword.data,
    }),
  })

  const checkPasswordJson = await checkReq.json()

  if (!checkReq.ok) {
    const { error } = ErrorResponseSchema.parse(checkPasswordJson)
    return {
      errors: [error],
      success: "",
    }
  }

  // 2. Eliminar el presupuesto por ID
  const deleteUrl = `${process.env.API_URL}/budgets/${budgetId}`
  const deleteReq = await fetch(deleteUrl, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const deleteJson = await deleteReq.json()

  if (!deleteReq.ok) {
    const { error } = ErrorResponseSchema.parse(deleteJson)
    return {
      errors: [error],
      success: "",
    }
  }

  const successMessage = SuccessSchema.parse(deleteJson)

  revalidatePath("/admin/budgets")

  return {
    errors: [],
    success: successMessage,
  }
}