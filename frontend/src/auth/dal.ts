import { redirect } from "next/navigation"
import { cookies } from "next/headers"



export const verifySession = async() => {
    const token = cookies().get('KashLy_TOOKEN')?.value
    
    if (!token) {
        redirect('/auth/login')
    }

    
}