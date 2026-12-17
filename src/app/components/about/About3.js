import Image from "next/image";

export default function About3({ history }) {
  return (
    <section className="mx-auto w-[89%] max-w-6xl border-t border-emerald-100/20 py-14 md:py-20">
      <div className="flex flex-col-reverse items-center gap-8 md:gap-12 lg:flex-row lg:gap-16">
        {/* Image */}
        <div className="w-full lg:flex-1">
          <div
            data-edit="about:history.image"
            data-edit-type="image"
            className="group relative aspect-[3/2] w-full overflow-hidden rounded-[1.75rem] lg:aspect-square"
          >
            <Image
              src={history.image.src}
              alt={history.image.alt}
              fill
              sizes="(min-width:1024px) 45vw, 90vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out motion-safe:group-hover:scale-[1.035]"
            />
          </div>
        </div>

        {/* Text Content */}
        <div
          data-edit-list="about:history.paragraphs"
          data-edit-kind="paragraph"
          data-edit-min="1"
          className="mx-auto w-full space-y-4 md:space-y-6 lg:flex-1"
        >
          <h2
            data-edit="about:history.title"
            className="text-3xl font-bold leading-tight tracking-tight before:mb-6 before:block before:h-0.5 before:w-12 before:bg-brand-light sm:text-4xl md:text-5xl"
          >
            {history.title}
          </h2>
          {history.paragraphs.map((p, i) => (
            <p
              key={i}
              data-edit={`about:history.paragraphs.${i}`}
              data-edit-type="text"
              className="text-base leading-relaxed text-emerald-50/85 sm:text-lg lg:leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
