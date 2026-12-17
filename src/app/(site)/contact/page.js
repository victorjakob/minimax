import { PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { tel } from "@/app/lib/contact";
import Location from "@/app/components/Location";
import PageHero from "@/app/components/PageHero";
import ContactForm from "@/app/components/homepage/Contact";
import { getContent } from "@/app/lib/content";

export const metadata = {
  title: "Hafðu samband",
  description:
    "Hafðu samband við MiniMax: hringdu, sendu skilaboð eða kíktu til okkar í Engihjalla 8, 200 Kópavogi.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const [contact, settings] = await Promise.all([
    getContent("contact"),
    getContent("settings"),
  ]);

  return (
    <main>
      <PageHero area="contact" label="Hafðu samband" {...contact.hero}>
        <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-1 font-semibold text-brand-darker">
          <a
            href={tel(settings.phones[0].number)}
            className="inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline"
          >
            <PhoneIcon aria-hidden="true" className="size-5 shrink-0" />
            {settings.phones[0].number}
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="inline-flex items-center gap-2 break-all py-2 underline-offset-4 hover:underline"
          >
            <EnvelopeIcon aria-hidden="true" className="size-5 shrink-0" />
            {settings.email}
          </a>
        </div>
      </PageHero>
      <ContactForm settings={settings} content={contact.form} />
      <Location settings={settings} visit={contact.visit} />
    </main>
  );
}
