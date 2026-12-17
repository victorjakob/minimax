import AppSection from "@/app/components/homepage/AppSection";
import About from "@/app/components/homepage/About";
import Contact from "@/app/components/homepage/Contact";
import HeroHome from "@/app/components/homepage/HeroHome";
import WhoWeAre from "@/app/components/homepage/WhoWeAre";
import { getContent } from "@/app/lib/content";

export const metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [home, services, contact, settings] = await Promise.all([
    getContent("home"),
    getContent("services"),
    getContent("contact"),
    getContent("settings"),
  ]);

  return (
    <main>
      <HeroHome hero={home.hero} />
      <AppSection content={home.app} />
      <About title={home.services.title} services={services.items} />
      <WhoWeAre content={home.whoWeAre} />
      <Contact settings={settings} content={contact.form} />
    </main>
  );
}
