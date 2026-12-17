import { ActionLink } from "@/app/components/SiteLink";
import styles from "./Details.module.css";
import Image from "next/image";

import {
  ArrowUpRightIcon,
  ArrowDownIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

export default function HeroHome({ hero }) {
  const words = hero.title.split(" ");
  const accent = words.pop();
  const symbol = hero.image.src === "/brand/minimax-symbol.svg";
  return (
    <section className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p data-edit="home:hero.eyebrow" className={styles.eyebrow}>
            {hero.eyebrow}
          </p>
          <h1 data-edit="home:hero.title" className={styles.title}>
            {words.join(" ")}{" "}
            <span className="block text-brand-dark">{accent}</span>
          </h1>
          <p
            data-edit="home:hero.description"
            data-edit-type="text"
            className={styles.description}
          >
            {hero.description}
          </p>
          <div className={styles.actions}>
            <ActionLink
              id="heroServices"
              className={`mm-cta ${styles.primary}`}
              suffix={<ArrowRightIcon className="size-4" aria-hidden="true" />}
            />
            <ActionLink
              id="heroApp"
              className="mm-jump inline-flex items-center gap-2 py-2 text-brand-dark"
              suffix={
                <span aria-hidden="true" className="mm-arrow">
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>
              }
            />
          </div>
        </div>
        <div
          data-edit="home:hero.image"
          data-edit-type="image"
          className={symbol ? styles.art : styles.photo}
        >
          {symbol ? (
            <div className={styles.sculpture} aria-hidden="true">
              <div className={styles.stack}>
                {Array.from({ length: 8 }, (_, i) => (
                  <span
                    key={i}
                    className={styles.layer}
                    style={{ "--depth": 7 - i }}
                  />
                ))}
              </div>
            </div>
          ) : (
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 768px) 45vw, 90vw"
              className="object-cover"
            />
          )}
        </div>
      </div>
      <a
        className={styles.scroll}
        href="#thjonusta"
        aria-label="Fletta niður að þjónustu"
      >
        <ArrowDownIcon className="size-5" aria-hidden="true" />
      </a>
    </section>
  );
}
