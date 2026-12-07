import { cookies } from "next/headers";

export default function getToken() {
    const token = cookies().get('KashLy_TOKEN')?.value
    return token
}