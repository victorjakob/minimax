import PageHero from "@/app/components/PageHero";
import ServiceList from "@/app/components/services/Services";
import { getContent } from "@/app/lib/content";

export const metadata = {
  title: "Þjónusta",
  description:
    "Bókhald, skattskil, skattaráðgjöf, rekstrargreiningar og lífeyrisráðgjöf fyrir einstaklinga og fyrirtæki af öllum stærðum.",
  alternates: { canonical: "/services" },
};

export default async function Services() {
  const { hero, items } = await getContent("services");

  return (
    <main>
      <PageHero area="services" label="Þjónusta" {...hero} />
      <ServiceList items={items} />
    </main>
  );
}
