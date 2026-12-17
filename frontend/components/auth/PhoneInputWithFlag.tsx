'use client'

import { useEffect, useMemo, useRef, useState } from "react"
import ErrorMessage from "../ui/ErrorMessage"
import {
    COUNTRY_CODES,
    CountryCodeItem,
    getCountryFlagUrl
} from "@/src/data/countryCodes"
import Image from "next/image"

type PhoneInputWithFlagProps = {
    error?: string
    selectedCountry: CountryCodeItem
    onCountryChange: (country: CountryCodeItem) => void
    localPhone: string
    onLocalPhoneChange: (value: string) => void
    inputClassName: string
}

export default function PhoneInputWithFlag({
    error,
    selectedCountry,
    onCountryChange,
    localPhone,
    onLocalPhoneChange,
    inputClassName,
}: PhoneInputWithFlagProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [search, setSearch] = useState('')
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const filteredCountries = useMemo(() => {
        const q = search.trim().toLowerCase()
        if (!q) return COUNTRY_CODES
        return COUNTRY_CODES.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.dialCode.toLowerCase().includes(q) ||
                c.iso.toLowerCase().includes(q)
        )
    }, [search])

    const cleanedLocal = localPhone.replace(/[\s()-]/g, '').trim()
    const normalizedE164Phone = cleanedLocal ? `${selectedCountry.dialCode}${cleanedLocal}` : ''

    return (
        <div className="flex flex-col gap-2" ref={containerRef}>
            <label
                className="text-sm font-extrabold tracking-wide text-[#141B2D]"
                htmlFor="phone_local"
            >
                Teléfono (WhatsApp)
            </label>

            <div className="relative flex gap-2">
                {/* Botón con bandera y código */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-expanded={isOpen}
                    aria-label="Seleccionar código de país"
                    className="flex items-center gap-2 bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 focus:border-[#47A329] focus:ring-4 focus:ring-[#47A329]/15 outline-none transition-all px-3.5 py-3.5 rounded-xl text-[#141B2D] font-bold cursor-pointer shrink-0"
                >
                    <Image
                        src={getCountryFlagUrl(selectedCountry.iso, 'w20')}
                        alt={`Bandera de ${selectedCountry.name}`}
                        className="w-5 h-3.5 object-cover rounded-[2px] border border-slate-200"
                    />
                    <span>{selectedCountry.dialCode}</span>
                    <span className="text-xs text-slate-500">▾</span>
                </button>

                {/* Input controlado para el número local */}
                <input
                    id="phone_local"
                    type="tel"
                    inputMode="numeric"
                    placeholder="Ej. 987654321"
                    value={localPhone}
                    onChange={(e) => onLocalPhoneChange(e.target.value)}
                    className={`flex-1 ${inputClassName}`}
                />

                {/* Menú desplegable con banderas */}
                {isOpen && (
                    <div className="absolute left-0 top-[calc(100%+6px)] z-30 w-72 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
                        <div className="p-2 border-b border-slate-100">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar país o código (+51)..."
                                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#47A329]"
                                autoFocus
                            />
                        </div>

                        <ul className="max-h-56 overflow-y-auto divide-y divide-slate-50">
                            {filteredCountries.length > 0 ? (
                                filteredCountries.map((country) => {
                                    const isSelected =
                                        country.iso === selectedCountry.iso &&
                                        country.dialCode === selectedCountry.dialCode
                                    return (
                                        <li key={`${country.iso}-${country.dialCode}`}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    onCountryChange(country)
                                                    setIsOpen(false)
                                                    setSearch('')
                                                }}
                                                className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                                    isSelected
                                                        ? 'bg-[#47A329]/10 font-bold text-[#141B2D]'
                                                        : 'hover:bg-slate-50 text-[#141B2D]'
                                                }`}
                                            >
                                                <span className="flex items-center gap-2.5">
                                                    <Image
                                                        src={getCountryFlagUrl(country.iso, 'w20')}
                                                        alt={`Bandera de ${country.name}`}
                                                        className="w-5 h-3.5 object-cover rounded-[2px] border border-slate-200"
                                                    />
                                                    <span>{country.name}</span>
                                                </span>
                                                <span className="font-semibold text-slate-600">
                                                    {country.dialCode}
                                                </span>
                                            </button>
                                        </li>
                                    )
                                })
                            ) : (
                                <li className="px-3.5 py-4 text-sm text-slate-400 text-center">
                                    No se encontraron países
                                </li>
                            )}
                        </ul>
                    </div>
                )}
            </div>

            {/* Valor final en formato E.164 que viajará en FormData como `phone` */}
            <input type="hidden" name="phone" value={normalizedE164Phone} />

            <p className="text-xs text-slate-500">
                Número completo:{' '}
                <span className="font-semibold text-[#141B2D]">
                    {normalizedE164Phone || `${selectedCountry.dialCode}...`}
                </span>
            </p>

            {error && <ErrorMessage>{error}</ErrorMessage>}
        </div>
    )
}