"use client"

import { User } from "@/src/schemas"
import { useFormState } from "react-dom"
import { useEffect, useMemo, useState } from "react"
import { toast } from "react-toastify"
import PhoneInputWithFlag from "@/components/auth/PhoneInputWithFlag"
import {
  COUNTRY_CODES,
  CountryCodeItem,
  DEFAULT_COUNTRY,
} from "@/src/data/countryCodes"
import { updateProfile } from "@/action/update-profile-action"
import ErrorMessage from "../ui/ErrorMessage"

type ContactChannel = "phone" | "email"

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#141B2D] placeholder:text-slate-400 transition-all outline-none focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15"

function parsePhoneNumber(fullPhone?: string | null): {
  country: CountryCodeItem
  localNumber: string
} {
  if (!fullPhone) {
    return { country: DEFAULT_COUNTRY, localNumber: "" }
  }

  const cleaned = fullPhone.replace(/[\s()-]/g, "").trim()

  // Ordenamos por longitud de dialCode descendente para evitar falsos matchs (ej. +1 vs +51)
  const sortedCountries = [...COUNTRY_CODES].sort(
    (a, b) => b.dialCode.length - a.dialCode.length
  )

  const matchedCountry = sortedCountries.find((c) =>
    cleaned.startsWith(c.dialCode)
  )

  if (matchedCountry) {
    return {
      country: matchedCountry,
      localNumber: cleaned.slice(matchedCountry.dialCode.length),
    }
  }

  return {
    country: DEFAULT_COUNTRY,
    localNumber: cleaned.startsWith("+") ? cleaned : cleaned,
  }
}

export default function ProfileForm({ user }: { user: User }) {
  const parsedPhone = useMemo(() => parsePhoneNumber(user?.phone), [user?.phone])

  // Si el usuario tiene teléfono, solo muestra teléfono; si no, solo email
  const channel: ContactChannel = user?.phone ? "phone" : "email"

  const [selectedCountry, setSelectedCountry] = useState<CountryCodeItem>(
    parsedPhone.country
  )
  const [localPhone, setLocalPhone] = useState<string>(parsedPhone.localNumber)

  const [state, dispatch] = useFormState(updateProfile, {
    errors: {},
    success: "",
  })

  useEffect(() => {
    if (state.success) {
      toast.success(state.success)
    }
  }, [state])

  return (
    <form className="space-y-6 text-[#141B2D]" noValidate action={dispatch}>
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
        {state.errors.name?.[0] && (
          <ErrorMessage>{state.errors.name[0]}</ErrorMessage>
        )}
      </div>

      {/* Solo el campo correspondiente al método de registro del usuario */}
      {channel === "phone" ? (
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
          {state.errors.email?.[0] && (
            <ErrorMessage>{state.errors.email[0]}</ErrorMessage>
          )}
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