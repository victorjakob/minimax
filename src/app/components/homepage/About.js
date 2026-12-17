import { ActionLink } from "@/app/components/SiteLink";

import { PlusIcon } from "@heroicons/react/24/outline";

export default function About({ title, services }) {
  return (
    <section
      id="thjonusta"
      className="scroll-mt-20 bg-foreground py-16 text-white md:py-24"
    >
      <div className="mx-auto grid w-[89%] max-w-6xl gap-10 md:grid-cols-[2fr_3fr]">
        <div>
          <h2
            data-edit="home:services.title"
            className="mb-8 text-4xl font-bold tracking-tight lg:text-5xl"
          >
            {title}
          </h2>
          <ActionLink
            id="contact"
            className="mm-cta inline-block rounded-full bg-brand-light px-6 py-3 font-semibold text-main hover:bg-white"
          />
        </div>
        <div data-edit-list="services:items" data-edit-kind="service">
          {services.map((section, index) => (
            <details
              name="services"
              key={section.id}
              data-edit={`services:items.${index}`}
              data-edit-type="service"
              className="mm-service group border-t border-white/25 last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-lg hover:text-brand-light lg:text-xl [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-sm text-brand-light">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {section.title}
                </span>
                <PlusIcon
                  aria-hidden="true"
                  className="ml-auto h-6 w-6 shrink-0 text-brand-light transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="pb-6 leading-relaxed text-emerald-50">
                {section.summary}
              </p>
            </details>
          ))}
          <ActionLink
            id="services"
            className="mt-7 inline-block font-semibold underline underline-offset-4 hover:text-brand-light"
          />
        </div>
      </div>
    </section>
  );
}
