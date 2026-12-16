import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import CtaSection from "@/components/home/CtaSection";
import SocialLinks from "@/components/footer/SocialLinks";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#141B2D]">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#47A329] to-[#15803D] text-sm font-black text-white shadow-2xs">
              K
            </span>
            <span className="text-xl font-black tracking-tight text-[#141B2D]">
              Kash<span className="text-[#47A329]">Ly</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href="#como-funciona" className="transition-colors hover:text-[#141B2D]">
              Cómo funciona
            </a>
            <a href="#beneficios" className="transition-colors hover:text-[#141B2D]">
              Beneficios
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/auth/login"
              className="rounded-xl px-3.5 py-2 text-sm font-bold text-[#141B2D] transition-colors hover:bg-slate-100"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/auth/register"
              className="rounded-xl bg-[#47A329] px-4 py-2 text-sm font-bold text-white shadow-2xs transition-colors hover:bg-[#38881e]"
            >
              Crear cuenta
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-20 pb-16">
        <HeroSection />
        <HowItWorksSection />
        <CtaSection />
      </main>

      <footer className="border-t border-slate-200/80 bg-[#F8FAFC] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs font-medium text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#141B2D]">KashLy</span>. Gestión
            inteligente de presupuestos y gastos.
          </p>
          <div className="flex items-center gap-4">
            <SocialLinks/>
            <Link href="/auth/login" className="hover:text-[#141B2D]">
              Acceso
            </Link>
            <Link href="/auth/register" className="hover:text-[#141B2D]">
              Registro
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
