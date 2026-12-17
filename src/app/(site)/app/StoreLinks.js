import { ActionLink } from "@/app/components/SiteLink";
import { FaApple, FaGooglePlay } from "react-icons/fa";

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
