export type CountryCodeItem = {
    iso: string
    name: string
    dialCode: string
}

export const COUNTRY_CODES: CountryCodeItem[] = [
    { iso: 'PE', name: 'Perú', dialCode: '+51' },
    { iso: 'MX', name: 'México', dialCode: '+52' },
    { iso: 'CO', name: 'Colombia', dialCode: '+57' },
    { iso: 'AR', name: 'Argentina', dialCode: '+54' },
    { iso: 'CL', name: 'Chile', dialCode: '+56' },
    { iso: 'EC', name: 'Ecuador', dialCode: '+593' },
    { iso: 'BO', name: 'Bolivia', dialCode: '+591' },
    { iso: 'PY', name: 'Paraguay', dialCode: '+595' },
    { iso: 'UY', name: 'Uruguay', dialCode: '+598' },
    { iso: 'BR', name: 'Brasil', dialCode: '+55' },
    { iso: 'ES', name: 'España', dialCode: '+34' },
    { iso: 'US', name: 'Estados Unidos', dialCode: '+1' },
    { iso: 'CA', name: 'Canadá', dialCode: '+1' },
]

export const DEFAULT_COUNTRY = COUNTRY_CODES[0] // Perú (+51)

export function getCountryFlagUrl(iso: string, size: 'w20' | 'w40' = 'w20'): string {
    return `https://flagcdn.com/${size}/${iso.toLowerCase()}.png`
}