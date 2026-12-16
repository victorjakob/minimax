import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/app/lib/auth";
import { signOut } from "../actions";

// Everything inside here needs a signed-in admin. The middleware already sends visitors
// without a session to the login page; this also checks the admin list on every request.
export default async function PanelLayout({ children }) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen">
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/admin" className="flex items-center gap-3">
            <Image
              src="/brand/minimax-larett-litur.svg"
              alt="MiniMax"
              width={748}
              height={160}
              className="h-7 w-auto"
            />
            <span className="text-main/50 hidden text-sm sm:inline">
              Stjórnborð
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm">
            <Link
              href="/admin"
              className="text-main/70 rounded-lg px-3 py-2 transition hover:bg-black/5 hover:text-main"
            >
              Yfirlit
            </Link>
            <Link
              href="/admin/skilabod"
              className="text-main/70 rounded-lg px-3 py-2 transition hover:bg-black/5 hover:text-main"
            >
              Skilaboð
            </Link>
          </nav>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-main/60 hidden sm:inline">{admin.email}</span>
            <form action={signOut}>
              <button className="text-main/70 rounded-lg px-3 py-2 transition hover:bg-black/5 hover:text-main">
                Skrá út
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
