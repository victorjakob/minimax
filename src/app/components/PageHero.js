import Image from "next/image";
import Link from "@/app/components/SiteLink";
import styles from "./homepage/Details.module.css";

export default function PageHero({
  label,
  area,
  title,
  text,
  image,
  children,
}) {
  return (
    <header className="mx-auto w-[89%] max-w-6xl pt-32 md:pt-36">
      <div
        className={`${styles.art} relative isolate grid items-center gap-7 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14 ${image ? "md:grid-cols-2" : ""}`}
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
        <div className="relative max-w-2xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-brand-darker">
            <Link className="hover:underline" href="/">
              MiniMax
            </Link>{" "}
            / {label}
          </p>
          <h1
            data-edit={area && `${area}:hero.title`}
            className={`font-bold leading-[1.06] tracking-[-.045em] ${area ? "text-[clamp(1.625rem,6vw,4.25rem)]" : "text-[clamp(1.125rem,6.7vw,3.5rem)]"}`}
          >
            {title}
          </h1>
          {text && (
            <p
              data-edit={area && `${area}:hero.text`}
              data-edit-type="text"
              className="mt-5 max-w-xl leading-relaxed md:text-lg"
            >
              {text}
            </p>
          )}
          {children}
        </div>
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
              sizes="(min-width:768px) 40vw, 85vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </header>
  );
}
