import Location from "@/app/components/Location";
import ContactHero from "@/app/components/contact/ContactHero";
import ContactForm from "@/app/components/homepage/Contact";
import { getContent } from "@/app/lib/content";

export const metadata = {
  title: "Hafðu samband",
  description:
    "Hafðu samband við MiniMax: hringdu, sendu skilaboð eða kíktu til okkar í Engihjalla 8, 200 Kópavogi.",
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const [contact, settings] = await Promise.all([getContent("contact"), getContent("settings")]);

  return (
    <main className="pt-20">
      <ContactHero title={contact.hero.title} text={contact.hero.text} />
      <ContactForm settings={settings} content={contact.form} />
      <Location settings={settings} visit={contact.visit} />
    </main>
  );
}
