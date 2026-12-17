"use client";

import { useLayoutEffect, useId, useRef, useState } from "react";
import { PhotoIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { uploadImage } from "./upload";

const inputClass =
  "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base text-[#2a2829] outline-none transition focus:border-[#00804a] focus:ring-4 focus:ring-[#00aa63]/15";

export function Field({ label, hint, error, children }) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#2a2829]">
        {label}
      </label>
      {typeof children === "function" ? children(id) : children}
      {hint && !error && <p className="text-xs text-black/50">{hint}</p>}
      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}

export function TextInput({
  label,
  hint,
  error,
  value,
  onChange,
  autoFocus,
  type = "text",
}) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <input
          id={id}
          type={type}
          value={value ?? ""}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
    </Field>
  );
}

export function TextArea({ label, hint, error, value, onChange, autoFocus }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || CSS.supports("field-sizing", "content")) return;

    // The dialog is hidden on mount. Measure once it has a width, then
    // remeasure only when wrapping changes, ignoring our own height updates.
    let width = 0;
    function fit() {
      if (!el.clientWidth || width === el.clientWidth) return;
      width = el.clientWidth;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el.parentElement);
    return () => observer.disconnect();
  }, [value]);
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <textarea
          id={id}
          ref={ref}
          rows={3}
          value={value ?? ""}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} block min-h-[calc(3lh+1.5rem+2px)] max-h-[480px] resize-none overflow-y-auto leading-relaxed [field-sizing:content]`}
        />
      )}
    </Field>
  );
}

// Shows the current photo; a new one can be picked or dropped in. It is resized and
// uploaded right away, and only becomes part of the page when "Vista" is pressed.
export function ImageField({
  label = "Mynd",
  value,
  onChange,
  folder,
  allowRemove,
  error,
}) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  const take = async (file) => {
    if (!file) return;
    setBusy(true);
    setProblem(null);
    try {
      const src = await uploadImage(file, folder);
      onChange({ src, alt: value?.alt ?? "" });
    } catch (e) {
      console.error(e);
      setProblem(
        e.message === "Þetta er ekki mynd."
          ? e.message
          : "Ekki tókst að hlaða myndinni upp. Reyndu aftur.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-[#2a2829]">{label}</p>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          take(e.dataTransfer.files?.[0]);
        }}
        className={`relative flex items-center gap-4 rounded-2xl border-2 border-dashed p-3 transition ${
          dragging ? "border-[#00aa63] bg-[#00aa63]/5" : "border-black/10"
        }`}
      >
        <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-black/5">
          {value?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value.src}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-black/30">
              <PhotoIcon className="h-8 w-8" />
            </div>
          )}
          {busy && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70 text-xs">
              Hleð upp…
            </div>
          )}
        </div>
        <div className="flex flex-col items-start gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="rounded-lg bg-[#2a2829] px-4 py-2 text-sm text-white transition hover:bg-black disabled:opacity-50"
          >
            {value?.src ? "Velja nýja mynd" : "Velja mynd"}
          </button>
          <span className="text-xs text-black/50">…eða dragðu mynd hingað</span>
          {allowRemove && value?.src && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="text-xs text-red-700 underline-offset-2 hover:underline"
            >
              Fjarlægja mynd
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            take(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {(problem || error) && (
        <p className="text-xs text-red-700">{problem || error}</p>
      )}
      {value?.src && (
        <TextInput
          label="Lýsing á myndinni"
          hint="Stutt lýsing fyrir skjálesara og Google, t.d. „Skrifstofan í Engihjalla“."
          value={value.alt}
          onChange={(alt) => onChange({ ...value, alt })}
        />
      )}
    </div>
  );
}

export function PhoneList({ value, onChange, errorFor }) {
  const update = (i, patch) =>
    onChange(value.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-[#2a2829]">Símanúmer</p>
      {value.map((p, i) => (
        <div key={i} className="flex items-start gap-2">
          <input
            aria-label="Heiti"
            value={p.label}
            placeholder="t.d. Skrifstofa"
            onChange={(e) => update(i, { label: e.target.value })}
            className={`${inputClass} flex-[3]`}
          />
          <input
            aria-label="Númer"
            value={p.number}
            inputMode="tel"
            placeholder="547 2210"
            onChange={(e) => update(i, { number: e.target.value })}
            className={`${inputClass} flex-[2]`}
          />
          <button
            type="button"
            aria-label="Eyða númeri"
            disabled={value.length <= 1}
            onClick={() => onChange(value.filter((_, j) => j !== i))}
            className="mt-2 rounded-lg p-2 text-black/40 transition hover:bg-red-50 hover:text-red-700 disabled:opacity-30"
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>
      ))}
      {errorFor("phones") && (
        <p className="text-xs text-red-700">{errorFor("phones")}</p>
      )}
      {value.length < 6 && (
        <button
          type="button"
          onClick={() => onChange([...value, { label: "", number: "" }])}
          className="inline-flex items-center gap-1 text-sm text-[#00804a] hover:underline"
        >
          <PlusIcon className="h-4 w-4" /> Bæta við númeri
        </button>
      )}
    </div>
  );
}
