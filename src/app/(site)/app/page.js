import styles from "./Motion.module.css";
import { ActionLink } from "@/app/components/SiteLink";
import { StoreLinks } from "@/app/components/homepage/AppSection";
import { getContent } from "@/app/lib/content";
import Phone from "./Phone";
import Image from "next/image";
import {
  CameraIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

export const metadata = {
  title: "MiniMax appið",
  description:
    "Skannaðu kvittanir, sendu þær til MiniMax og fylgstu með stöðunni í símanum. Sæktu appið fyrir iPhone eða Android.",
  alternates: { canonical: "/app" },
};
const icons = [CameraIcon, PaperAirplaneIcon, CheckCircleIcon];

export default async function AppPage() {
  const { app, appPage: content } = await getContent("home");
  return (
    <main className="pt-24 lg:pt-28">
      <section className="overflow-hidden bg-[radial-gradient(ellipse_at_76%_52%,#b3f2d5,#eefaf5_52%,#f7fcfa)]">
        <div className="mx-auto grid w-[89%] max-w-6xl items-center gap-12 py-12 md:grid-cols-[1.12fr_1fr] lg:py-16">
          <div className={styles.copy}>
            <div className="flex items-center gap-3 font-semibold text-brand-darker">
              <Image
                src="/brand/minimax-takn-litur.svg"
                alt=""
                width={40}
                height={40}
                className="rounded-xl"
              />
              MiniMax appið
            </div>
            <h1
              data-edit="home:app.title"
              className="mb-6 mt-7 text-balance text-[clamp(2.75rem,6.6vw,5.75rem)] font-bold leading-[1.02] tracking-[-0.055em]"
            >
              {app.title}
            </h1>
            <p
              className="mb-8 max-w-md text-lg leading-relaxed md:text-xl md:leading-relaxed"
              data-edit="home:appPage.intro"
              data-edit-type="text"
            >
              {content.intro}
            </p>
            <StoreLinks className={styles.stores} />
          </div>
          <Phone />
        </div>
      </section>
      <section className="bg-main text-white">
        <div className="mx-auto w-[89%] max-w-6xl py-16 md:py-24">
          <h2
            data-edit="home:appPage.guide"
            className="text-4xl font-bold tracking-tight md:text-5xl"
          >
            {content.guide}
          </h2>
          <ol className={`${styles.steps} mt-12 grid gap-10 md:grid-cols-3`}>
            {content.steps.map(({ title, text }, i) => {
              const Icon = icons[i];
              return (
                <li key={i} style={{ "--step": i }}>
                  <div className="mb-5 flex items-center gap-4 text-emerald-300">
                    <Icon className="size-8" />
                    <span className="h-px grow bg-white/20" />
                    <span className="font-mono text-sm">0{i + 1}</span>
                  </div>
                  <h3
                    className="text-2xl font-semibold tracking-tight"
                    data-edit={`home:appPage.steps.${i}.title`}
                  >
                    {title}
                  </h3>
                  <p
                    className="mt-3 leading-relaxed text-emerald-50/80"
                    data-edit={`home:appPage.steps.${i}.text`}
                    data-edit-type="text"
                  >
                    {text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <section className="mx-auto grid w-[89%] max-w-6xl items-start gap-10 py-16 md:grid-cols-[2fr_3fr] md:py-24">
        <div>
          <h2
            data-edit="home:appPage.faqTitle"
            className="max-w-xs text-4xl font-bold tracking-tight md:text-5xl"
          >
            {content.faqTitle}
          </h2>
          <ActionLink
            id="contact"
            className="mm-cta mt-6 inline-flex rounded-full bg-brand-dark px-6 py-3 font-semibold text-white hover:bg-brand-darker"
          />
        </div>
        <div className="border-t border-emerald-900/15">
          {content.faq.map(({ title, text }, i) => (
            <details
              key={i}
              className={`${styles.question} group border-b border-emerald-900/15`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-semibold hover:text-brand-darker [&::-webkit-details-marker]:hidden">
                <span data-edit={`home:appPage.faq.${i}.title`}>{title}</span>
                <PlusIcon className="size-6 shrink-0 text-brand-dark group-open:rotate-45 motion-safe:transition-transform" />
              </summary>
              <p
                className="max-w-xl pb-6 leading-relaxed"
                data-edit={`home:appPage.faq.${i}.text`}
                data-edit-type="text"
              >
                {text}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
