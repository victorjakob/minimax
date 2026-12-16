import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";

export const metadata = { title: "Yfirlit" };

const when = (iso) =>
  new Intl.DateTimeFormat("is-IS", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Atlantic/Reykjavik",
  }).format(new Date(iso));

export default async function AdminHome() {
  const supabase = await createClient();
  const [{ data: lastEdit }, { count: messageCount }] = await Promise.all([
    supabase
      .from("minimax_content")
      .select("updated_at")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("minimax_contact_submissions")
      .select("id", { count: "exact", head: true }),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Velkomin</h1>
      <p className="text-main/70 mt-2 text-lg">
        Hér getur þú breytt öllu efni á minimax.is.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/"
          className="group rounded-2xl bg-brand p-8 text-white shadow-sm transition hover:bg-brand-dark"
        >
          <h2 className="text-2xl font-semibold">Breyta vefnum</h2>
          <p className="mt-2 text-white/80">
            {lastEdit?.updated_at
              ? `Síðast breytt ${when(lastEdit.updated_at)}`
              : "Engu hefur verið breytt enn"}
          </p>
          <span className="mt-6 inline-block font-medium group-hover:underline">
            Opna vefinn →
          </span>
        </Link>
        <Link
          href="/admin/skilabod"
          className="group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5 transition hover:ring-brand/40"
        >
          <h2 className="text-2xl font-semibold">Skilaboð af vefnum</h2>
          <p className="text-main/60 mt-2">
            {typeof messageCount === "number"
              ? `${messageCount} skilaboð alls`
              : "Saga fyrirspurna"}
          </p>
          <span className="mt-6 inline-block font-medium text-brand-dark group-hover:underline">
            Skoða skilaboð →
          </span>
        </Link>
      </section>

      <div className="mt-10 rounded-2xl bg-brand/10 px-6 py-5 text-sm leading-relaxed text-brand-darker">
        <p className="font-medium">Svona breytir þú vefnum</p>
        <p className="mt-1">
          Ýttu á „Breyta vefnum“ og farðu á þá síðu sem þú vilt breyta. Smelltu
          á græna blýantinn neðst í horninu, smelltu svo á hvaða texta eða mynd
          sem er, breyttu og ýttu á „Vista“. „Afturkalla“ tekur síðustu
          breytingu til baka.
        </p>
      </div>
    </div>
  );
}
