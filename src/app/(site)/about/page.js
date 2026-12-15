import About2 from "@/app/components/about/About2";
import About3 from "@/app/components/about/About3";
import AboutHero from "@/app/components/about/AboutHero";
import WeAre from "@/app/components/about/WeAre";
import Contact from "@/app/components/homepage/Contact";
import { getContent } from "@/app/lib/content";

export const metadata = {
  title: "Um okkur",
  description:
    "Kynntu þér MiniMax og fólkið á bak við bókhaldsstofuna: reynsla, nákvæmni og persónuleg þjónusta í Kópavogi.",
  alternates: { canonical: "/about" },
};

export default async function About() {
  const [about, contact, settings] = await Promise.all([
    getContent("about"),
    getContent("contact"),
    getContent("settings"),
  ]);

  return (
    <div>
      <AboutHero hero={about.hero} />
      <About2 intro={about.intro} />
      <About3 history={about.history} />
      <WeAre title={about.team.title} members={about.team.members} />
      <Contact settings={settings} content={contact.form} />
    </div>
  );
}
