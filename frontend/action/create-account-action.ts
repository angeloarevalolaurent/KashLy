"use server"
import { ErrorResponseSchema, RegisterSchema, SuccessSchema } from "@/src/schemas";

type prevStateProps = {
    errors: {
            email?: string[]
            phone?: string[]
            name?: string[]
            password?: string[]
            password_confirmation?: string[]
            general?:string
        }
    success: string
}

export async function registerAccount (prevState:prevStateProps, formData: FormData): Promise<prevStateProps>{
    //TODO: Obtener los datos del formulario
    const registerData = {
        email: formData.get('email')?? '',
        phone: formData.get('phone') ?? '',
        name: formData.get('name'),
        password: formData.get('password'),
        password_confirmation: formData.get('password_confirmation')
    }
    //console.log('registerData:', registerData)

    //TODO: Validar los datos con Zod
    const register = RegisterSchema.safeParse(registerData)
   
    //Manejo de errores de validación
    if (!register.success) {
      //   console.log('zod fieldErrors:', register.error.flatten().fieldErrors)
        return{
            errors: register.error.flatten().fieldErrors,
            success: prevState.success
        }
    }


    //TODO: Registrar Usuario
   const url= `${process.env.API_URL}/auth/create-account`

    const req  = await fetch(url, ({
        method: 'POST',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify({
            name: register.data?.name,
            email: register.data?.email || null,
            phone: register.data?.phone || null,
            password: register.data?.password
        })
    }))
    
    const responseText = await req.text()

console.log('API URL:', url)
console.log('STATUS:', req.status)
console.log('CONTENT TYPE:', req.headers.get('content-type'))
console.log('RESPONSE:', responseText)
    
    //TODO: Manejo de errores del backend
    if (!req.ok) {
      const parsedError = ErrorResponseSchema.safeParse(responseText);
      return {
        errors: {
          general: parsedError.data?.error
            
        },
        success: "",
      };
    }
   
    //TODO: Respuesta exitosa
    const success = SuccessSchema.parse(responseText)
    return{
        errors:{},
        success
    }
}