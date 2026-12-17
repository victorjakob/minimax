import Image from "next/image";

export default function About2({ intro }) {
  return (
    <section className="mx-auto w-[89%] max-w-6xl py-14 md:py-20">
      <div className="flex flex-col items-center gap-8 md:gap-12 lg:flex-row lg:gap-16">
        {/* Text Content */}
        <div className="mx-auto w-full space-y-4 md:space-y-6 lg:flex-1">
          <h2
            data-edit="about:intro.title"
            className="text-3xl font-bold tracking-tight before:mb-6 before:block before:h-0.5 before:w-12 before:bg-brand-light sm:text-4xl md:text-5xl"
          >
            {intro.title}
          </h2>
          <p
            data-edit="about:intro.text"
            data-edit-type="text"
            className="text-base leading-relaxed text-emerald-50/85 sm:text-lg lg:leading-relaxed"
          >
            {intro.text}
          </p>
          <h3
            data-edit="about:intro.subtitle"
            className="border-l-2 border-brand-light pl-5 text-xl font-medium leading-snug text-emerald-200"
          >
            {intro.subtitle}
          </h3>
        </div>

        {/* Image */}
        <div className="mx-auto w-full lg:flex-1">
          <div
            data-edit="about:intro.image"
            data-edit-type="image"
            className="group relative aspect-[3/2] w-full overflow-hidden rounded-[1.75rem] lg:aspect-[5/4]"
          >
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width:1024px) 45vw, 90vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out motion-safe:group-hover:scale-[1.035]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
