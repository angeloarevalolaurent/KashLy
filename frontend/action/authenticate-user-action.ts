import { LoginSchema } from "@/src/schemas";




export async function authenticate (prevState:any ,formData: FormData){

    const loginCredentials = {
        email: formData.get('email'),
        password:formData.get('password')
    }

    const authenticate = LoginSchema.safeParse(loginCredentials)

    if (!authenticate.success) {
        return{
            errors: authenticate.error.issues.map(issue=> issue.message),
           
        }
    }
}