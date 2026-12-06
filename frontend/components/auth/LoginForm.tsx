'use client'

import { authenticate } from "@/action/authenticate-user-action"
import { useEffect, useState } from "react"
import { useFormState } from "react-dom"
import ErrorMessage from "../ui/ErrorMessage"
import { toast } from "react-toastify"
import PhoneInputWithFlag from "./PhoneInputWithFlag"
import { CountryCodeItem, DEFAULT_COUNTRY } from "@/src/data/countryCodes"

type ContactChannel = 'phone' | 'email'

const inputClassName =
    "w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15 outline-none transition-all p-3.5 rounded-xl text-[#141B2D] placeholder:text-slate-400"

export default function LoginForm() {
    const [channel, setChannel] = useState<ContactChannel>('phone')
    const [selectedCountry, setSelectedCountry] = useState<CountryCodeItem>(DEFAULT_COUNTRY)
    const [localPhone, setLocalPhone] = useState('')

    const [state, dispatch] = useFormState(authenticate, {
        errors: {},
    })

    useEffect(() => {
        if (state.errors) {
            state.errors.general?.forEach((error) =>
                toast.error(error)
            )
        }
    }, [state])

    const handleSelectChannel = (nextChannel: ContactChannel) => {
        setChannel(nextChannel)
        if (nextChannel === 'email') {
            setLocalPhone('')
        }
        requestAnimationFrame(() => {
            const targetId = nextChannel === 'phone' ? 'phone_local' : 'email'
            document.getElementById(targetId)?.focus()
        })
    }

    return (
        <form
            action={dispatch}
            className="mt-10 space-y-5 text-[#141B2D]"
            noValidate
        >
            {/* Canal activo para el login */}
            <input type="hidden" name="channel" value={channel} />

            {/* Selector entre Teléfono / WhatsApp (por defecto) y Correo */}
            <div className="space-y-2">
                <span className="block text-sm font-semibold text-slate-600">
                    Método de inicio de sesión
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200">
                    <button
                        type="button"
                        onClick={() => handleSelectChannel('phone')}
                        className={`py-2 px-3 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                            channel === 'phone'
                                ? 'bg-white text-[#141B2D] shadow-sm border border-slate-200/80'
                                : 'text-slate-500 hover:text-[#141B2D]'
                        }`}
                    >
                        Teléfono / WhatsApp
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSelectChannel('email')}
                        className={`py-2 px-3 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                            channel === 'email'
                                ? 'bg-white text-[#141B2D] shadow-sm border border-slate-200/80'
                                : 'text-slate-500 hover:text-[#141B2D]'
                        }`}
                    >
                        Correo electrónico
                    </button>
                </div>
            </div>

            {channel === 'phone' ? (
                <PhoneInputWithFlag
                    error={state.errors.phone?.[0]}
                    selectedCountry={selectedCountry}
                    onCountryChange={setSelectedCountry}
                    localPhone={localPhone}
                    onLocalPhoneChange={setLocalPhone}
                    inputClassName={inputClassName}
                />
            ) : (
                <div className="flex flex-col gap-2">
                    <label
                        className="font-bold text-lg text-[#141B2D]"
                        htmlFor="email"
                    >
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Email de Inicio de Sesión"
                        className={inputClassName}
                        name="email"
                    />
                    {state.errors.email?.[0] && (
                        <ErrorMessage>
                            {state.errors.email[0]}
                        </ErrorMessage>
                    )}
                </div>
            )}

            <div className="flex flex-col gap-2">
                <label
                    className="font-bold text-lg text-[#141B2D]"
                    htmlFor="password"
                >
                    Password
                </label>

                <input
                    id="password"
                    type="password"
                    placeholder="Password de Inicio de Sesión"
                    className={inputClassName}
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
                value="Iniciar Sesión"
                className="bg-gradient-to-r from-[#47A329] to-[#38881e] hover:from-[#3d8f22] hover:to-[#2e7217] active:scale-[0.99] shadow-lg shadow-[#47A329]/25 w-full p-3.5 rounded-xl text-white font-black text-lg tracking-wide cursor-pointer transition-all block"
            />
        </form>
    )
}