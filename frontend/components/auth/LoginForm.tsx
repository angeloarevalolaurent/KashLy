'use client'

import { authenticate } from "@/action/authenticate-user-action"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import ErrorMessage from "../ui/ErrorMessage"
import { toast } from "react-toastify"

export default function LoginForm() {

    const [state, dispatch] = useFormState(authenticate,{
        errors:{},
    })


    useEffect(()=>{
        if (state.errors) {
           state.errors.general?.forEach(error=>
            toast.error(error)
           )
        }
        
    },[state])

    return (
        <>
            <form
                action={dispatch}
                className="mt-10 space-y-5 text-[#141B2D]"
                noValidate
            >
                <div className="flex flex-col gap-2">
                    <label
                        className="font-bold text-lg text-[#141B2D]"
                        htmlFor="email"
                    >Email</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Inicio de Sesión"
                        className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 outline-none transition-all p-3.5 rounded-xl text-[#141B2D] placeholder:text-slate-400"
                        name="email"
                    />
                     {state.errors.email?.[0] && (
                        <ErrorMessage>
                            {state.errors.email[0]}
                        </ErrorMessage>
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <label
                        className="font-bold text-lg text-[#141B2D]"
                        htmlFor="password"
                    >Password</label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Password de Inicio de Sesión"
                        className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 outline-none transition-all p-3.5 rounded-xl text-[#141B2D] placeholder:text-slate-400"
                        name="password"
                    />
                    {state.errors.password?.[0] && (
                        <ErrorMessage>
                            {state.errors.password[0]}
                        </ErrorMessage>
                    )}
                </div>

                <input
                    type="submit"
                    value='Iniciar Sesión'
                    className="bg-gradient-to-r from-[#47A329] to-[#38881e] hover:from-[#3d8f22] hover:to-[#2e7217] active:scale-[0.99] shadow-lg shadow-[#47A329]/25 w-full p-3.5 rounded-xl text-white font-black text-lg tracking-wide cursor-pointer transition-all block"
                />
            </form>
        </>
    )
}