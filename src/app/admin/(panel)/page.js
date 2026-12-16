import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";

export const metadata = { title: "Yfirlit" };

const AREAS = [
  { key: "home", label: "Forsíða", href: "/" },
  { key: "services", label: "Þjónusta", href: "/services" },
  { key: "about", label: "Um okkur og starfsfólk", href: "/about" },
  { key: "contact", label: "Hafðu samband", href: "/contact" },
  {
    key: "settings",
    label: "Netfang, símanúmer og heimilisfang",
    href: "/contact",
  },
];

const when = (iso) =>
  new Intl.DateTimeFormat("is-IS", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Atlantic/Reykjavik",
  }).format(new Date(iso));

export default async function AdminHome() {
  const supabase = await createClient();
  const [{ data: saved }, { count: messageCount }] = await Promise.all([
    supabase.from("minimax_content").select("key, updated_at"),
    supabase
      .from("minimax_contact_submissions")
      .select("id", { count: "exact", head: true }),
  ]);
  const savedAt = Object.fromEntries(
    (saved || []).map((r) => [r.key, r.updated_at]),
  );

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Velkomin</h1>
      <p className="text-main/70 mt-2 text-lg">
        Hér getur þú breytt öllu efni á minimax.is.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        {AREAS.map((a) => (
          <Link
            key={a.key}
            href={a.href}
            className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:ring-brand/40"
          >
            <h2 className="text-lg font-medium">{a.label}</h2>
            <p className="text-main/60 mt-1 text-sm">
              {savedAt[a.key]
                ? `Síðast breytt ${when(savedAt[a.key])}`
                : "Óbreytt frá upphaflegri útgáfu"}
            </p>
            <span className="mt-4 inline-block text-sm text-brand-dark group-hover:underline">
              Opna síðuna →
            </span>
          </Link>
        ))}
        <Link
          href="/admin/skilabod"
          className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:ring-brand/40"
        >
          <h2 className="text-lg font-medium">Skilaboð af vefnum</h2>
          <p className="text-main/60 mt-1 text-sm">
            {typeof messageCount === "number"
              ? `${messageCount} skilaboð alls`
              : "Saga fyrirspurna"}
          </p>
          <span className="mt-4 inline-block text-sm text-brand-dark group-hover:underline">
            Skoða skilaboð →
          </span>
        </Link>
      </section>

      <div className="mt-10 rounded-2xl bg-brand/10 px-6 py-5 text-sm leading-relaxed text-brand-darker">
        <p className="font-medium">Svona breytir þú vefnum</p>
        <p className="mt-1">
          Opnaðu síðu hér fyrir ofan og smelltu á græna blýantinn neðst í
          horninu. Smelltu svo á hvaða texta eða mynd sem er, breyttu og ýttu á
          „Vista“. „Afturkalla“ tekur síðustu breytingu til baka.
        </p>
      </div>
    </div>
  );
}
