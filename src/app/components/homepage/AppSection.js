import { ActionLink } from "@/app/components/SiteLink";
import Receipt from "./Receipt";
import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa";

export default function AppSection({ content }) {
  return (
    <section
      id="appid"
      aria-labelledby="app-title"
      className="scroll-mt-28 bg-[#f1faf6]"
    >
      <div className="mx-auto grid w-[89%] max-w-6xl items-center gap-5 py-8 md:grid-cols-[1fr_12rem] lg:grid-cols-[1fr_15rem_auto] lg:gap-8">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <Image
              src="/brand/minimax-takn-litur.svg"
              alt=""
              width={34}
              height={34}
              className="rounded-xl"
            />
            <h2 id="app-title" className="font-bold text-brand-darker">
              MiniMax appið
            </h2>
          </div>
          <h3
            data-edit="home:app.title"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            {content.title}
          </h3>
          <p
            data-edit="home:app.text"
            data-edit-type="text"
            className="mt-2 max-w-xl leading-relaxed"
          >
            {content.text}
          </p>
          <ActionLink
            id="appDetails"
            className="mm-jump mt-4 inline-flex items-center gap-2 font-semibold text-brand-darker"
            suffix={<span aria-hidden="true">→</span>}
          />
        </div>
        <div className="hidden lg:block">
          <Receipt />
        </div>
        <StoreLinks className="md:justify-end" />
      </div>
    </section>
  );
}

export function StoreLinks({ className = "" }) {
  return (
    <div className={`flex flex-wrap gap-2 xl:gap-3 ${className}`}>
      <ActionLink
        id="apple"
        className="flex items-center gap-2 rounded-xl bg-main px-3 py-2.5 text-sm font-semibold leading-tight text-white hover:bg-brand-darker motion-safe:transition motion-safe:hover:-translate-y-0.5 sm:px-4 sm:text-base"
        caption="Sækja í"
        prefix={<FaApple aria-hidden="true" size={24} />}
      />
      <ActionLink
        id="google"
        className="flex items-center gap-2 rounded-xl border border-emerald-900 px-3 py-2.5 text-sm font-semibold leading-tight hover:bg-white motion-safe:transition motion-safe:hover:-translate-y-0.5 sm:px-4 sm:text-base"
        caption="Sækja á"
        prefix={<FaGooglePlay aria-hidden="true" size={20} />}
      />
    </div>
  );
}
