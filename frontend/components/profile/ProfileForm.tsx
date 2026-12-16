"use client"

import { useState } from "react"
import PhoneInputWithFlag from "@/components/auth/PhoneInputWithFlag"
import { CountryCodeItem, DEFAULT_COUNTRY } from "@/src/data/countryCodes"

type ContactChannel = "phone" | "email"

type ProfileUser = {
  name?: string
  email?: string | null
  phone?: string | null
}

type ProfileFormProps = {
  user?: ProfileUser
}

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all outline-none focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15"

export default function ProfileForm({ user }: ProfileFormProps) {
  const initialChannel: ContactChannel =
    !user?.phone && user?.email ? "email" : "phone"

  const [channel, setChannel] = useState<ContactChannel>(initialChannel)
  const [selectedCountry, setSelectedCountry] =
    useState<CountryCodeItem>(DEFAULT_COUNTRY)
  const [localPhone, setLocalPhone] = useState("")

  const handleSelectChannel = (nextChannel: ContactChannel) => {
    setChannel(nextChannel)
    if (nextChannel === "email") {
      setLocalPhone("")
    }
    requestAnimationFrame(() => {
      const targetId = nextChannel === "phone" ? "phone_local" : "email"
      document.getElementById(targetId)?.focus()
    })
  }

  return (
    <form className="space-y-6 text-[#141B2D]" noValidate>
      <input type="hidden" name="channel" value={channel} />

      {/* Nombre */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="name"
          className="text-sm font-extrabold tracking-wide text-[#141B2D]"
        >
          Nombre
        </label>
        <input
          id="name"
          type="text"
          name="name"
          defaultValue={user?.name ?? ""}
          placeholder="Tu Nombre"
          className={inputClassName}
        />
      </div>

      {/* Selector entre Teléfono / WhatsApp (por defecto) y Email */}
      <div className="space-y-2">
        <span className="block text-sm font-extrabold tracking-wide text-[#141B2D]">
          Método de contacto principal
        </span>
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => handleSelectChannel("phone")}
            className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-bold transition-all ${
              channel === "phone"
                ? "border border-slate-200/80 bg-white text-[#141B2D] shadow-2xs"
                : "text-slate-500 hover:text-[#141B2D]"
            }`}
          >
            Teléfono / WhatsApp
          </button>
          <button
            type="button"
            onClick={() => handleSelectChannel("email")}
            className={`cursor-pointer rounded-lg px-3 py-2 text-sm font-bold transition-all ${
              channel === "email"
                ? "border border-slate-200/80 bg-white text-[#141B2D] shadow-2xs"
                : "text-slate-500 hover:text-[#141B2D]"
            }`}
          >
            Correo electrónico
          </button>
        </div>

        {(user?.phone || user?.email) && (
          <p className="text-xs font-medium text-slate-500">
            Registrado actualmente:{" "}
            <span className="font-bold text-[#141B2D]">
              {user.phone || user.email}
            </span>
          </p>
        )}
      </div>

      {/* Campo según el método seleccionado */}
      {channel === "phone" ? (
        <PhoneInputWithFlag
          selectedCountry={selectedCountry}
          onCountryChange={setSelectedCountry}
          localPhone={localPhone}
          onLocalPhoneChange={setLocalPhone}
          inputClassName={inputClassName}
        />
      ) : (
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-sm font-extrabold tracking-wide text-[#141B2D]"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            defaultValue={user?.email ?? ""}
            placeholder="Tu Email"
            className={inputClassName}
          />
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          className="block w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#47A329] to-[#38881e] p-3.5 text-base font-black tracking-wide text-white shadow-lg shadow-[#47A329]/25 transition-all hover:from-[#3d8f22] hover:to-[#2e7217] active:scale-[0.99]"
        >
          Guardar Cambios
        </button>
      </div>
    </form>
  )
}