import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";
import { tel } from "@/app/lib/contact";

export const metadata = { title: "Skilaboð" };

const PAGE_SIZE = 25;

const when = (iso) =>
  new Intl.DateTimeFormat("is-IS", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Atlantic/Reykjavik",
  }).format(new Date(iso));

const PAGES = {
  "/": "Forsíða",
  "/about": "Um okkur",
  "/contact": "Hafðu samband",
  "/services": "Þjónusta",
};

// Every message sent through the contact form, newest first. Read-only: the messages
// also arrive by email, this is the history (and the backup if an email goes missing).
export default async function MessagesPage({ searchParams }) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam, 10) || 1);
  const from = (page - 1) * PAGE_SIZE;

  const supabase = await createClient();
  const {
    data: messages,
    count,
    error,
  } = await supabase
    .from("minimax_contact_submissions")
    .select("id, created_at, name, email, phone, company, message, page", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);

  const pages = Math.max(1, Math.ceil((count || 0) / PAGE_SIZE));

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        Skilaboð af vefnum
      </h1>
      <p className="text-main/70 mt-2 text-lg">
        Öll skilaboð sem hafa borist í gegnum fyrirspurnarformið, nýjustu efst.
        Þau berast líka í tölvupósti.
      </p>

      {error && (
        <p className="mt-8 rounded-2xl bg-red-50 px-6 py-4 text-sm text-red-800">
          Ekki tókst að sækja skilaboðin. Reyndu að endurhlaða síðuna.
        </p>
      )}

      {!error && messages.length === 0 && (
        <p className="text-main/60 mt-8 rounded-2xl bg-white px-6 py-10 text-center ring-1 ring-black/5">
          Engin skilaboð ennþá.
        </p>
      )}

      <ul className="mt-8 space-y-4">
        {messages?.map((m) => (
          <li
            key={m.id}
            className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-lg font-medium">
                {m.name}
                {m.company && (
                  <span className="text-main/60 font-normal">
                    {" "}
                    · {m.company}
                  </span>
                )}
              </h2>
              <time dateTime={m.created_at} className="text-main/50 text-sm">
                {when(m.created_at)}
              </time>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 text-sm">
              <a
                href={`mailto:${m.email}`}
                className="text-brand-dark hover:underline"
              >
                {m.email}
              </a>
              {m.phone && (
                <a
                  href={tel(m.phone)}
                  className="text-brand-dark hover:underline"
                >
                  {m.phone}
                </a>
              )}
              {m.page && (
                <span className="text-main/40">
                  Sent af síðunni {PAGES[m.page] || m.page}
                </span>
              )}
            </div>
            <p className="mt-4 whitespace-pre-wrap leading-relaxed">
              {m.message}
            </p>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav className="mt-8 flex items-center justify-between text-sm">
          {page > 1 ? (
            <Link
              href={`/admin/skilabod?page=${page - 1}`}
              className="text-brand-dark hover:underline"
            >
              ← Nýrri
            </Link>
          ) : (
            <span />
          )}
          <span className="text-main/50">
            Síða {page} af {pages}
          </span>
          {page < pages ? (
            <Link
              href={`/admin/skilabod?page=${page + 1}`}
              className="text-brand-dark hover:underline"
            >
              Eldri →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
