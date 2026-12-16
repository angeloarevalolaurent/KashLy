"use client"

import { FingerPrintIcon, UserIcon } from '@heroicons/react/20/solid'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const tabs = [
    { name: 'Mi Cuenta', href: '/admin/profile/settings', icon: UserIcon },
    { name: 'Cambiar Password', href: '/admin/profile/password', icon: FingerPrintIcon },
]

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
}

export default function ProfileTabs() {
    const router = useRouter()
    const pathname = usePathname()
    const currentTab =
        tabs.find((tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`)) ?? tabs[0]

    return (
        <div className="mb-6">
            {/* Selector móvil */}
            <div className="sm:hidden">
                <label htmlFor="tabs" className="sr-only">
                    Selecciona una sección del perfil
                </label>
                <select
                    id="tabs"
                    name="tabs"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-bold text-[#141B2D] shadow-2xs transition-all outline-none focus:border-[#47A329] focus:bg-white focus:ring-4 focus:ring-[#47A329]/15"
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => router.push(e.target.value)}
                    value={currentTab.href}
                >
                    {tabs.map((tab) => (
                        <option value={tab.href} key={tab.name}>
                            {tab.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Pestañas en escritorio */}
            <div className="hidden sm:block">
                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-1.5">
                    <nav className="grid grid-cols-2 gap-1.5" aria-label="Tabs">
                        {tabs.map((tab) => {
                            const isActive = pathname === tab.href || pathname.startsWith(`${tab.href}/`)

                            return (
                                <Link
                                    key={tab.name}
                                    href={tab.href}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={classNames(
                                        isActive
                                            ? 'bg-white text-[#141B2D] shadow-xs ring-1 ring-slate-200/80'
                                            : 'text-slate-600 hover:bg-white/60 hover:text-[#141B2D]',
                                        'group flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all'
                                    )}
                                >
                                    <tab.icon
                                        className={classNames(
                                            isActive
                                                ? 'text-[#47A329]'
                                                : 'text-slate-400 group-hover:text-[#47A329]',
                                            'h-4 w-4 shrink-0 transition-colors'
                                        )}
                                        aria-hidden="true"
                                    />
                                    <span>{tab.name}</span>
                                </Link>
                            )
                        })}
                    </nav>
                </div>
            </div>
        </div>
    )
}