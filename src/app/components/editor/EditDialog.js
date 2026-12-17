"use client";

import LinkFields from "./LinkFields";
import { useRef, useEffect, useState } from "react";
import { ImageField, PhoneList, TextArea, TextInput } from "./fields";

const TITLES = {
  link: "Breyta tengli",
  line: "Breyta texta",
  text: "Breyta texta",
  image: "Breyta mynd",
  service: "Breyta þjónustu",
  member: "Breyta starfsmanni",
  settings: "Samskiptaupplýsingar",
};

export function Dialog({ title, children, footer, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      data-editor-ui
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[96vw] max-w-xl rounded-3xl bg-white font-sans text-main shadow-2xl backdrop:bg-emerald-950/30 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white text-[#2a2829] shadow-2xl sm:rounded-3xl">
        <div className="border-b border-black/5 px-6 py-4">
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {children}
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-black/5 bg-black/[0.02] px-6 py-4">
          {footer}
        </div>
      </div>
    </dialog>
  );
}

export const primaryButton =
  "rounded-xl bg-[#00804a] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#006b3e] disabled:opacity-50";
export const secondaryButton =
  "rounded-xl px-4 py-2.5 text-sm text-black/70 transition hover:bg-black/5 hover:text-black";

// One dialog for every kind of editable thing. `value` is the current content at the
// clicked spot; `onSave` returns the server's answer so field errors can be shown here.
export default function EditDialog({
  type,
  path,
  value,
  folder,
  onSave,
  onDelete,
  onClose,
}) {
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const prefix = path ? `${path}.` : "";
  const errorFor = (field) => {
    const full = field ? prefix + field : path;
    return result?.issues?.find(
      (i) => i.path === full || i.path.startsWith(`${full}.`),
    )?.message;
  };
  const set = (field) => (v) => setDraft((d) => ({ ...d, [field]: v }));

  const close = () => {
    if (saving) return;
    if (
      JSON.stringify(value) !== JSON.stringify(draft) &&
      !window.confirm("Hætta við og fleygja óvistuðum breytingum?")
    )
      return;
    onClose();
  };
  const save = async () => {
    if (saving) return;
    setSaving(true);
    const res = await onSave(draft);
    setSaving(false);
    if (res?.ok) onClose();
    else setResult(res);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
    if (e.key === "Enter" && type === "line" && e.target.tagName === "INPUT")
      save();
  };

  let body;
  switch (type) {
    case "link":
      body = (
        <LinkFields
          draft={draft}
          setDraft={setDraft}
          path={path}
          errorFor={errorFor}
        />
      );
      break;
    case "line":
      body = (
        <TextInput
          label="Texti"
          value={draft}
          onChange={setDraft}
          autoFocus
          error={errorFor("")}
        />
      );
      break;
    case "text":
      body = (
        <TextArea
          label="Texti"
          value={draft}
          onChange={setDraft}
          autoFocus
          error={errorFor("")}
        />
      );
      break;
    case "image":
      body = (
        <ImageField
          value={draft}
          onChange={setDraft}
          folder={folder}
          error={errorFor("")}
        />
      );
      break;
    case "service":
      body = (
        <>
          <TextInput
            label="Heiti"
            value={draft.title}
            onChange={set("title")}
            autoFocus
            error={errorFor("title")}
          />
          <TextArea
            label="Stutt lýsing (forsíða)"
            hint="Birtist þegar smellt er á þjónustuna á forsíðunni."
            value={draft.summary}
            onChange={set("summary")}
            error={errorFor("summary")}
          />
          <TextArea
            label="Lýsing (þjónustusíða)"
            value={draft.description}
            onChange={set("description")}
            error={errorFor("description")}
          />
          <ImageField
            value={draft.image}
            onChange={set("image")}
            folder={folder}
            error={errorFor("image")}
          />
        </>
      );
      break;
    case "member":
      body = (
        <>
          <TextInput
            label="Nafn"
            value={draft.name}
            onChange={set("name")}
            autoFocus
            error={errorFor("name")}
          />
          <TextInput
            label="Starfsheiti"
            value={draft.title}
            onChange={set("title")}
            error={errorFor("title")}
          />
          <ImageField
            label="Mynd"
            value={draft.image}
            onChange={(img) =>
              set("image")(img ? { ...img, alt: img.alt || draft.name } : null)
            }
            folder={folder}
            allowRemove
            error={errorFor("image")}
          />
        </>
      );
      break;
    case "settings":
      body = (
        <>
          <TextInput
            label="Netfang"
            type="email"
            value={draft.email}
            onChange={set("email")}
            autoFocus
            error={errorFor("email")}
          />
          <PhoneList
            value={draft.phones}
            onChange={set("phones")}
            errorFor={(f) => errorFor(f)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput
              label="Staður (valfrjálst)"
              value={draft.address.place}
              onChange={(v) => set("address")({ ...draft.address, place: v })}
              error={errorFor("address.place")}
            />
            <TextInput
              label="Gata"
              value={draft.address.street}
              onChange={(v) => set("address")({ ...draft.address, street: v })}
              error={errorFor("address.street")}
            />
            <TextInput
              label="Póstnúmer"
              value={draft.address.postcode}
              onChange={(v) =>
                set("address")({ ...draft.address, postcode: v })
              }
              error={errorFor("address.postcode")}
            />
            <TextInput
              label="Bær"
              value={draft.address.town}
              onChange={(v) => set("address")({ ...draft.address, town: v })}
              error={errorFor("address.town")}
            />
          </div>
          <p className="text-xs text-black/50">
            Breytist alls staðar á vefnum: fótur, hafðu samband og tölvupóstar.
          </p>
        </>
      );
      break;
    default:
      body = <p>Óþekkt svæði.</p>;
  }

  return (
    <Dialog
      title={TITLES[type] || "Breyta"}
      onClose={close}
      footer={
        <>
          {onDelete &&
            (confirmDelete ? (
              <span className="flex items-center gap-2 text-sm">
                Eyða?
                <button
                  type="button"
                  onClick={onDelete}
                  className="rounded-lg bg-red-700 px-3 py-1.5 text-white"
                >
                  Já, eyða
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className={secondaryButton}
                >
                  Nei
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="text-sm text-red-700 hover:underline"
              >
                Eyða
              </button>
            ))}
          <div className="ml-auto flex items-center gap-2">
            {result?.error && (
              <span className="mr-2 text-sm text-red-700">{result.error}</span>
            )}
            <button type="button" onClick={close} className={secondaryButton}>
              Hætta við
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className={primaryButton}
            >
              {saving ? "Vistar…" : "Vista á vef"}
            </button>
          </div>
        </>
      }
    >
      <div onKeyDown={onKeyDown} className="space-y-5">
        {body}
      </div>
    </Dialog>
  );
}
