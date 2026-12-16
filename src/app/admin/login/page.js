import Image from "next/image";
import { redirect } from "next/navigation";
import { getAdmin } from "@/app/lib/auth";
import LoginForm from "./LoginForm";

export const metadata = { title: "Innskráning" };

export default async function LoginPage({ searchParams }) {
  if (await getAdmin()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 sm:p-10">
        <Image
          src="/brand/minimax-larett-litur.svg"
          alt="MiniMax"
          width={748}
          height={160}
          className="h-9 w-auto"
        />
        <h1 className="mb-8 mt-8 text-3xl font-semibold tracking-tight">
          Skrá inn
        </h1>
        <LoginForm linkFailed={error === "link"} />
      </div>
    </main>
  );
}
