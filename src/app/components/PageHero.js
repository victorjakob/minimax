import Image from "next/image";
import Link from "@/app/components/SiteLink";
import styles from "./PageHero.module.css";

export default function PageHero({
  label,
  area,
  title,
  text,
  image,
  children,
}) {
  const heading = (
    <div>
      <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-brand-darker">
        <Link className="hover:underline" href="/">
          MiniMax
        </Link>
        <span className="font-normal text-emerald-900/40">/</span>
        {label}
      </p>
      <h1
        data-edit={area && `${area}:hero.title`}
        className={`text-balance font-bold leading-[1.04] tracking-[-.055em] ${area ? "text-[clamp(2.375rem,5.2vw,4.25rem)]" : "text-[clamp(1.125rem,6.7vw,3.5rem)]"}`}
      >
        {title}
      </h1>
    </div>
  );
  const intro = (
    <div className="max-w-xl">
      {text && (
        <p
          data-edit={area && `${area}:hero.text`}
          data-edit-type="text"
          className="leading-relaxed text-[#39594e] md:text-lg md:leading-relaxed"
        >
          {text}
        </p>
      )}
      {children}
    </div>
  );

  if (!area) {
    return (
      <header className="mx-auto w-[89%] max-w-6xl pt-32 md:pt-36">
        <div
          className={`${styles.panel} relative isolate overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 500 500"
            fill="none"
            className="pointer-events-none absolute -right-40 top-1/2 -z-10 w-[500px] -translate-y-1/2 text-brand-dark opacity-10 md:opacity-25"
          >
            <g transform="rotate(-34 250 250)" stroke="currentColor">
              {Array.from({ length: 9 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="250"
                  cy="250"
                  rx={160 + i * 16}
                  ry={90 + i * 16}
                />
              ))}
              <circle cx="250" cy="128" r="5" fill="currentColor" />
            </g>
          </svg>

          <div className="max-w-2xl space-y-5">
            {heading}
            {intro}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`${styles.hero} pt-32 md:pt-40 lg:pt-44`}>
      <div className="mx-auto grid w-[89%] max-w-6xl items-center gap-6 border-b border-emerald-950/10 pb-10 md:pb-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
        {image ? (
          <div className="space-y-6">
            {heading}
            {intro}
          </div>
        ) : (
          <>
            {heading}
            {intro}
          </>
        )}
        {image && (
          <div
            data-edit={`${area}:hero.image`}
            data-edit-type="image"
            className="relative aspect-[16/9] overflow-hidden rounded-2xl md:aspect-[3/2]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width:1024px) 50vw, 85vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </header>
  );
}
