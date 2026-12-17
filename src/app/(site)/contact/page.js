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
        <div className="mt-6 flex flex-wrap items-center gap-5 font-semibold">
          <a
            href={tel(settings.phones[0].number)}
            className="rounded-full bg-main px-6 py-3 text-white hover:bg-brand-darker"
          >
            {settings.phones[0].number}
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="break-all text-brand-darker underline underline-offset-4"
          >
            {settings.email}
          </a>
        </div>
      </PageHero>
      <ContactForm settings={settings} content={contact.form} />
      <Location settings={settings} visit={contact.visit} />
    </main>
  );
}
