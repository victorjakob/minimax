"use client";

import { useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { Dialog, primaryButton, secondaryButton } from "./EditDialog";

const KINDS = {
  service: {
    title: "Þjónustur",
    add: "Bæta við þjónustu",
    label: (s) => s.title,
  },
  member: {
    title: "Starfsfólk",
    add: "Bæta við starfsmanni",
    label: (m) => `${m.name} · ${m.title}`,
  },
  paragraph: {
    title: "Efnisgreinar",
    add: "Bæta við efnisgrein",
    label: (p) => (p.length > 90 ? `${p.slice(0, 90)}…` : p),
  },
};

// Reorder, remove and add items in a list (services, staff, paragraphs).
// Order and removals are saved together with "Vista"; adding saves at once and opens the new item.
export default function ListDialog({
  kind,
  items,
  min = 0,
  onSave,
  onAdd,
  onClose,
}) {
  const k = KINDS[kind];
  const [draft, setDraft] = useState(items);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const changed = JSON.stringify(draft) !== JSON.stringify(items);

  const move = (i, d) =>
    setDraft((list) => {
      const next = [...list];
      [next[i], next[i + d]] = [next[i + d], next[i]];
      return next;
    });

  const save = async () => {
    setSaving(true);
    const res = await onSave(draft);
    setSaving(false);
    if (res?.ok) onClose();
    else setError(res?.error || "Ekki tókst að vista.");
  };

  return (
    <Dialog
      title={k.title}
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            disabled={changed}
            title={
              changed ? "Vistaðu fyrst breytingarnar á röðinni" : undefined
            }
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00804a] hover:underline disabled:opacity-40"
          >
            <PlusIcon className="h-4 w-4" /> {k.add}
          </button>
          <div className="ml-auto flex items-center gap-2">
            {error && (
              <span className="mr-2 text-sm text-red-700">{error}</span>
            )}
            <button type="button" onClick={onClose} className={secondaryButton}>
              {changed ? "Hætta við" : "Loka"}
            </button>
            {changed && (
              <button
                type="button"
                onClick={save}
                disabled={saving}
                className={primaryButton}
              >
                {saving ? "Vistar…" : "Vista"}
              </button>
            )}
          </div>
        </>
      }
    >
      <p className="text-sm text-black/60">
        Notaðu örvarnar til að breyta röðinni. Smelltu á atriði á síðunni til að
        breyta því.
      </p>
      <ol className="divide-y divide-black/5 rounded-2xl ring-1 ring-black/10">
        {draft.map((item, i) => (
          <li
            key={item.id ?? `${i}-${item.slice?.(0, 20)}`}
            className="flex items-center gap-2 px-4 py-3"
          >
            <span className="w-6 text-sm text-black/40">{i + 1}.</span>
            <span className="flex-1 text-sm">{k.label(item)}</span>
            <button
              type="button"
              aria-label="Færa upp"
              disabled={i === 0}
              onClick={() => move(i, -1)}
              className="rounded-lg p-1.5 text-black/50 hover:bg-black/5 disabled:opacity-20"
            >
              <ArrowUpIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Færa niður"
              disabled={i === draft.length - 1}
              onClick={() => move(i, 1)}
              className="rounded-lg p-1.5 text-black/50 hover:bg-black/5 disabled:opacity-20"
            >
              <ArrowDownIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Eyða"
              disabled={draft.length <= min}
              onClick={() => setDraft((list) => list.filter((_, j) => j !== i))}
              className="rounded-lg p-1.5 text-black/40 hover:bg-red-50 hover:text-red-700 disabled:opacity-20"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </li>
        ))}
        {draft.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-black/50">
            Ekkert hér ennþá.
          </li>
        )}
      </ol>
    </Dialog>
  );
}
