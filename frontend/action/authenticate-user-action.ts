import { LoginSchema } from "@/src/schemas";

type ActionStateType = {
    errors: {
        email?: string[],
        password?: string[]
    }
}


export async function authenticate (prevState:ActionStateType ,formData: FormData){

    const loginCredentials = {
        email: formData.get('email'),
        password:formData.get('password')
    }

    const authenticate = LoginSchema.safeParse(loginCredentials)

    if (!authenticate.success) {
        return{
            errors: authenticate.error.flatten().fieldErrors,
           
        }
    }


     return {
        errors:{}
    }
}