import ServicesHero from "@/app/components/services/ServicesHero";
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
    <div>
      <ServicesHero title={hero.title} text={hero.text} />
      <ServiceList items={items} />
    </div>
  );
}
