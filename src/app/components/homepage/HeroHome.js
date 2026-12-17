import { ActionLink } from "@/app/components/SiteLink";
import styles from "./Details.module.css";
import Image from "next/image";

import { ArrowDownIcon } from "@heroicons/react/24/outline";

export default function HeroHome({ hero }) {
  const words = hero.title.split(" ");
  const accent = words.pop();
  const symbol = hero.image.src === "/brand/minimax-symbol.svg";
  return (
    <section className="mx-auto grid min-h-svh w-[89%] max-w-6xl content-center items-center gap-10 pb-12 pt-32 md:grid-cols-[1.15fr_1fr] md:gap-12 lg:pt-36">
      <div>
        <p
          data-edit="home:hero.eyebrow"
          className="text-xs font-bold uppercase tracking-widest text-brand-dark"
        >
          {hero.eyebrow}
        </p>
        <h1
          data-edit="home:hero.title"
          className="my-6 text-[clamp(2.7rem,6.3vw,5.75rem)] font-bold leading-[1.03] tracking-[-0.055em]"
        >
          {words.join(" ")}{" "}
          <span className="block text-brand-dark">{accent}</span>
        </h1>
        <p
          data-edit="home:hero.description"
          data-edit-type="text"
          className="max-w-md text-lg leading-relaxed md:text-xl"
        >
          {hero.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-semibold sm:gap-x-7">
          <ActionLink
            id="heroServices"
            className="mm-cta rounded-full bg-main px-5 py-3.5 text-white hover:bg-brand-darker sm:px-6"
          />
          <ActionLink
            id="heroApp"
            className="mm-jump inline-flex items-center gap-2 py-2 text-brand-dark"
            suffix={
              <span aria-hidden="true" className="mm-arrow">
                <ArrowDownIcon className="h-4 w-4" />
              </span>
            }
          />
        </div>
      </div>
      <div
        data-edit="home:hero.image"
        data-edit-type="image"
        className={`relative aspect-[1.65] overflow-hidden rounded-[2rem] bg-[#dff9ed] md:aspect-square md:rounded-[3rem] ${symbol ? styles.art : ""}`}
      >
        {symbol && (
          <svg
            aria-hidden="true"
            className={styles.orbits}
            viewBox="0 0 500 500"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <g>
              <g transform="rotate(-34 250 250)" stroke="currentColor">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <ellipse
                    key={i}
                    cx="250"
                    cy="250"
                    rx={278 + i * 14}
                    ry={171 + i * 14}
                    strokeOpacity={0.23 - i * 0.025}
                  />
                ))}
                <ellipse
                  className={styles.track}
                  opacity="0"
                  cx="250"
                  cy="250"
                  rx="292"
                  ry="185"
                  pathLength="100"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx="250"
                  cy="65"
                  r="6"
                  fill="#00aa63"
                  stroke="white"
                  strokeWidth="2"
                />
                <circle
                  cx="250"
                  cy="463"
                  r="5"
                  fill="#38ce86"
                  stroke="white"
                  strokeWidth="2"
                />
              </g>
            </g>
          </svg>
        )}
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="(min-width: 768px) 45vw, 90vw"
          className={symbol ? styles.mark : "object-cover"}
        />
      </div>
    </section>
  );
}
