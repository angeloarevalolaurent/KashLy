import AdminShell from "@/components/admin/AdminShell"
import SocialLinks from "@/components/footer/SocialLinks";
import ToastNotification from "@/components/ui/ToastNotification";
import { verifySession } from "@/src/auth/dal";


export default async function AdminLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  
    const {user} = await verifySession()

    return (
    <>
      <AdminShell
          user={user}
        >
          {children}
      </AdminShell>

      <ToastNotification />

      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-slate-500">
            Todos los Derechos Reservados {new Date().getFullYear()} ·{" "}
            <span className="font-bold text-[#141B2D]">Kashly</span>
          </p>

          <SocialLinks />
        </div>
      </footer>
    </>
  );
}