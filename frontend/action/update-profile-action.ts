"use server"

import getToken from "@/src/auth/token";
import { ErrorResponseSchema, ProfileFormSchema, SuccessSchema, User } from "@/src/schemas";
import { revalidatePath } from "next/cache";



type ActionStateType ={
   errors: {
            email?: string[]
            phone?: string[]
            name?: string[]
            general?:string
        }
    success:string
}

export async function updateProfile( prevState: ActionStateType, formData: FormData):Promise<ActionStateType>{
    const profile =  ProfileFormSchema.safeParse ({
        name: formData.get('name'),
        email: formData.get('email')?? '',
        phone: formData.get('phone') ?? '',
    })

    if (!profile.success) {
        return{
            errors: profile.error.flatten().fieldErrors,
            success: prevState.success
        }
    }
    const token = getToken()
    const url = `${process.env.API_URL}/auth/user`
    const req = await fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            name: profile.data.name,
            email: profile.data?.email || null,
            phone: profile.data?.phone || null,
        })
    })
    const json = await req.json()

     if (!req.ok) {
      const parsedError = ErrorResponseSchema.safeParse(json);
      return {
        errors: {
          general: parsedError.data?.error
            
        },
        success: "",
      };
    }

    revalidatePath('/admin/profile/settings')
    const success = SuccessSchema.parse(json)
    return {
        errors: {},
        success
    }

}