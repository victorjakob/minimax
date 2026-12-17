"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRightIcon,
  PencilIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function ActionChoice({ choice, onEdit, onOpen, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const submit = choice.path === "buttons.submit";
  return (
    <dialog
      ref={ref}
      data-editor-ui
      aria-labelledby="choice-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[90vw] max-w-sm rounded-3xl bg-white text-main shadow-2xl backdrop:bg-emerald-950/30 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-darker">
            {choice.href ? "Tengill" : "Aðgerð"}
          </p>
          <button
            type="button"
            aria-label="Loka"
            className="rounded-full bg-emerald-50 p-2"
            onClick={onClose}
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
        </div>
        <h2 id="choice-title" className="mt-2 text-xl font-bold">
          {choice.label}
        </h2>
        <p className="mt-2 break-words text-sm text-slate-600">
          {choice.href ||
            (submit
              ? "Opna reynir að senda eyðublaðið. Breyta breytir aðeins texta hnappsins."
              : "Veldu hvort þú vilt breyta efninu eða nota hnappinn.")}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onEdit}
            className="flex items-center justify-center gap-2 rounded-full bg-brand-dark py-3 font-semibold text-white hover:bg-brand-darker"
          >
            <PencilIcon className="h-4 w-4" />
            Breyta
          </button>
          <button
            type="button"
            onClick={() => {
              ref.current.close();
              onOpen();
            }}
            className="flex items-center justify-center gap-2 rounded-full border border-emerald-900/20 py-3 font-semibold hover:bg-emerald-50"
          >
            Opna
            <ArrowUpRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
