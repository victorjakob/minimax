import { ActionLink } from "@/app/components/SiteLink";
import Image from "next/image";

import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

export default function Services({ items }) {
  return (
    <section
      aria-label="Þjónusta"
      data-edit-list="services:items"
      data-edit-kind="service"
      className="mx-auto grid w-[89%] max-w-6xl gap-6 py-12 md:grid-cols-2 lg:grid-cols-3 lg:py-16"
    >
      {items.map((service, index) => (
        <article
          key={service.id}
          data-edit={`services:items.${index}`}
          data-edit-type="service"
          className="mm-card group flex flex-col overflow-hidden rounded-[1.75rem] border border-emerald-950/10 transition-colors hover:border-emerald-700/40"
        >
          <div className="relative aspect-[1.9] overflow-hidden">
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              sizes="(min-width:1024px) 360px, (min-width:768px) 45vw, 90vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-sm font-bold text-brand-darker"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h2 className="text-2xl font-bold tracking-tight">
              {service.title}
            </h2>
            <p className="mb-6 mt-3 leading-relaxed text-emerald-950/80">
              {service.description}
            </p>
            <ActionLink
              id="inquiry"
              className="mt-auto inline-flex items-center gap-2 self-start font-semibold text-brand-darker hover:underline"
              suffix={
                <>
                  <span className="sr-only">um {service.title}</span>
                  <ArrowUpRightIcon aria-hidden="true" className="h-4 w-4" />
                </>
              }
            />
          </div>
        </article>
      ))}
    </section>
  );
}
