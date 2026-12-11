"use server"

import getToken from "@/src/auth/token"
import { Budget, ErrorResponseSchema, PasswordValidationSchema } from "@/src/schemas"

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

  const token = getToken()
  const url = `${process.env.API_URL}/auth/check-password`

  const req = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      password: currentPassword.data,
    }),
  })

  const checkPasswordReq = await req.json()

  if (!req.ok) {
    const { error } = ErrorResponseSchema.parse(checkPasswordReq)
    return {
      errors: [error],
      success: "",
    }
  }

  return {
    errors: [],
    success: "",
  }
}