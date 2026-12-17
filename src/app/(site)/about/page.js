import { ActionLink } from "@/app/components/SiteLink";
import About2 from "@/app/components/about/About2";
import About3 from "@/app/components/about/About3";
import PageHero from "@/app/components/PageHero";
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
    <main>
      <PageHero area="about" label="Um okkur" {...about.hero}>
        <ActionLink
          id="team"
          className="mt-6 inline-block rounded-full bg-main px-6 py-3 font-semibold text-white hover:bg-brand-darker"
        />
      </PageHero>
      <WeAre title={about.team.title} members={about.team.members} />
      <div className="bg-foreground text-white">
        <About2 intro={about.intro} />
        <About3 history={about.history} />
      </div>
      <Contact settings={settings} content={contact.form} />
    </main>
  );
}
