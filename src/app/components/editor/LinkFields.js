import {
  defaultLinks,
  destinations,
  validDestination,
} from "@/app/lib/content/links";
import { TextInput } from "./fields";

export default function LinkFields({ draft, setDraft, path, errorFor }) {
  const id = path.split(".")[1];
  const local = destinations.some(([href]) => href === draft.href);
  const valid = validDestination(draft.href.trim());
  const shared = id.startsWith("nav")
    ? "Breytingin gildir alls staðar þar sem þessi valmyndartengill birtist."
    : id === "inquiry"
      ? "Þessi hnappur er sameiginlegur öllum þjónustukortum."
      : null;
  return (
    <>
      {shared && <p className="text-sm text-brand-darker">{shared}</p>}
      <TextInput
        label="Texti tengils"
        autoFocus
        value={draft.label}
        onChange={(label) => setDraft({ ...draft, label })}
        error={errorFor("label")}
      />
      <label className="block text-sm font-medium">
        Áfangastaður
        <select
          className="mt-2 w-full rounded-xl border border-black/15 bg-white p-3 text-base"
          value={local ? draft.href : ""}
          onChange={(e) => setDraft({ ...draft, href: e.target.value })}
        >
          {destinations.map(([href, name]) => (
            <option key={href} value={href}>
              {name}
            </option>
          ))}
          <option value="">Önnur slóð, sími eða netfang</option>
        </select>
      </label>
      {!local && (
        <TextInput
          label="Slóð"
          hint="https://… · mailto:nafn@fyrirtaeki.is · tel:+3541234567"
          value={draft.href}
          onChange={(href) => setDraft({ ...draft, href })}
          error={
            errorFor("href") ||
            (!valid && draft.href ? "Athugaðu slóðina." : null)
          }
        />
      )}
      <div className="rounded-2xl bg-emerald-50 p-4">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-darker">
          Forskoðun
        </p>
        <p className="my-2 break-words font-semibold">{draft.label}</p>
        {valid && (
          <a
            className="break-all text-sm text-brand-darker underline"
            href={draft.href.trim()}
            target="_blank"
            rel="noopener noreferrer"
          >
            {draft.href} ↗
          </a>
        )}
      </div>
      <button
        type="button"
        className="text-sm text-brand-darker underline"
        onClick={() => setDraft(defaultLinks[id])}
      >
        Endurheimta upphaflegan tengil
      </button>
    </>
  );
}
