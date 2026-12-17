"use client";

import ActionChoice from "./ActionChoice";
import { useCallback, useEffect, useState, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  CheckCircleIcon,
  ListBulletIcon,
  PencilIcon,
  Squares2X2Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { getEditorState, saveContent } from "@/app/admin/actions";
import { getPath, parseRef, setPath } from "@/app/lib/content/path";
import EditDialog from "./EditDialog";
import ListDialog from "./ListDialog";

const MODE_KEY = "minimax-edit-mode";

const newId = (prefix) => `${prefix}-${Date.now().toString(36)}`;
const NEW_ITEM = {
  service: () => ({
    id: newId("thjonusta"),
    title: "Ný þjónusta",
    summary: "Stutt lýsing á þjónustunni.",
    description: "Lýsing á þjónustunni.",
    image: { src: "/book1.jpg", alt: "Ný þjónusta" },
  }),
  member: () => ({
    id: newId("starfsmadur"),
    name: "Nýr starfsmaður",
    title: "Starfsheiti",
    image: null,
  }),
  paragraph: () => "Ný efnisgrein.",
};
const ITEM_TYPE = { service: "service", member: "member", paragraph: "text" };

// The on-page editor for signed-in admins: a floating pencil button turns on edit mode,
// where every element marked data-edit="area:path" gets an outline and opens a dialog
// when clicked. Saving writes to Supabase and refreshes the page in place.
export default function Editor() {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState(null); // { email, content }
  const [on, setOn] = useState(false);
  const [editing, setEditing] = useState(null); // { key, path, type }
  const [listing, setListing] = useState(null); // { key, path, kind, min }
  const [choice, setChoice] = useState(null);
  const opening = useRef(null);
  const [redo, setRedo] = useState([]);
  const busy = useRef(false);
  const [undo, setUndo] = useState([]);
  const [toast, setToast] = useState(null);
  const [anchors, setAnchors] = useState([]);

  useEffect(() => {
    getEditorState()
      .then((s) => {
        if (!s) return;
        setState(s);
        setOn(localStorage.getItem(MODE_KEY) === "1");
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!state) return;
    document.documentElement.classList.toggle("mm-editing", on);
    localStorage.setItem(MODE_KEY, on ? "1" : "0");
    return () => document.documentElement.classList.remove("mm-editing");
  }, [on, state]);

  useEffect(() => {
    setChoice(null);
    setEditing(null);
    setListing(null);
  }, [pathname]);

  // Clicks in edit mode open the editor instead of following links or toggling things.
  useEffect(() => {
    if (!on) return;
    let hovered = null;
    const onClick = (e) => {
      if (e.target.closest?.("[data-editor-ui]")) return;
      const action = e.target.closest?.("a[href],button,summary");
      if (action && opening.current === action) return;
      const el = e.target.closest?.("[data-edit]");
      const contact =
        action?.matches('a[href^="tel:"],a[href^="mailto:"]') &&
        !action.dataset.edit;
      if (!el && !contact) return;
      e.preventDefault();
      e.stopPropagation();
      const ref = contact
        ? { key: "settings", path: "", type: "settings" }
        : { ...parseRef(el.dataset.edit), type: el.dataset.editType || "line" };
      if (action) {
        setChoice({
          ...ref,
          action,
          label: action.innerText.trim() || action.getAttribute("aria-label"),
          href: action.getAttribute("href"),
        });
      } else setEditing(ref);
    };
    const onOver = (e) => {
      const el = e.target.closest?.("[data-edit]");
      if (el === hovered) return;
      hovered?.removeAttribute("data-edit-hover");
      if (el && !e.target.closest("[data-editor-ui]"))
        el.setAttribute("data-edit-hover", "");
      hovered = el;
    };
    window.addEventListener("click", onClick, true);
    window.addEventListener("mouseover", onOver, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("mouseover", onOver, true);
      hovered?.removeAttribute("data-edit-hover");
    };
  }, [on]);

  // Keep the "manage list" buttons pinned to their lists while scrolling.
  useEffect(() => {
    if (!on) {
      setAnchors([]);
      return;
    }
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const found = [...document.querySelectorAll("[data-edit-list]")].map(
          (el) => {
            const r = el.getBoundingClientRect();
            const { key, path } = parseRef(el.dataset.editList);
            return {
              key,
              path,
              kind: el.dataset.editKind,
              min: Number(el.dataset.editMin || 0),
              top: r.top,
              bottom: r.bottom,
              right: r.right,
            };
          },
        );
        setAnchors(
          found.filter((a) => a.bottom > 80 && a.top < window.innerHeight - 40),
        );
      });
    };
    measure();
    const timer = setInterval(measure, 800);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [on, pathname]);

  const flash = (text, tone = "ok") => {
    setToast({ text, tone });
    setTimeout(() => setToast(null), 2500);
  };

  const save = useCallback(
    async (key, data, { record = true } = {}) => {
      const before = state.content[key];
      if (busy.current) return { ok: false, error: "Vistun í gangi." };
      busy.current = true;
      let res;
      try {
        res = await saveContent(key, data);
      } catch {
        return { ok: false, error: "Ekki tókst að vista. Reyndu aftur." };
      } finally {
        busy.current = false;
      }
      if (!res.ok) return res;
      if (record) setRedo([]);
      if (record) setUndo((u) => [...u.slice(-29), { key, data: before }]);
      setState((s) => ({ ...s, content: { ...s.content, [key]: res.data } }));
      router.refresh();
      if (record) flash("Vistað á vefnum");
      return res;
    },
    [state, router],
  );

  const restore = async (forward = false) => {
    const last = (forward ? redo : undo).at(-1);
    if (!last || busy.current) return;
    const current = { key: last.key, data: state.content[last.key] };
    const res = await save(last.key, last.data, { record: false });
    if (!res.ok) return flash(res.error, "error");
    const pop = (stack) => stack.slice(0, -1);
    const push = (stack) => [...stack, current];
    setUndo(forward ? push : pop);
    setRedo(forward ? pop : push);
    flash(forward ? "Breyting endurheimt" : "Breyting afturkölluð");
  };

  if (!state) return null;

  const content = state.content;
  const area = editing && content[editing.key];
  const listItems = listing && getPath(content[listing.key], listing.path);

  // The list item the open dialog may delete, if it is editing one.
  const removable = (() => {
    if (!editing || !area) return null;
    const m = editing.path.match(/^(.*)\.(\d+)$/);
    if (!m || !["service", "member", "text"].includes(editing.type))
      return null;
    const list = getPath(area, m[1]);
    if (!Array.isArray(list)) return null;
    if (editing.type === "text" && list.length <= 1) return null;
    return { listPath: m[1], list, index: Number(m[2]) };
  })();

  return (
    <>
      {choice && (
        <ActionChoice
          choice={choice}
          onClose={() => setChoice(null)}
          onEdit={() => {
            choice.action.closest("dialog")?.close();
            setEditing({
              key: choice.key,
              path: choice.path,
              type: choice.type,
            });
            setChoice(null);
          }}
          onOpen={() => {
            const action = choice.action;
            setChoice(null);
            if (!action.isConnected) return;
            opening.current = action;
            try {
              action.click();
            } finally {
              opening.current = null;
            }
          }}
        />
      )}

      {/* Toolbar */}
      <div
        data-editor-ui
        className="fixed bottom-5 left-1/2 z-[150] w-max max-w-[96vw] -translate-x-1/2 font-sans"
      >
        {on ? (
          <div className="flex items-center gap-1 rounded-full bg-[#102f26] py-1.5 pl-5 pr-1.5 text-sm text-white shadow-2xl ring-1 ring-white/10">
            <PencilIcon className="mr-1 h-4 w-4 text-[#38ce86]" />
            <span className="mr-3 hidden sm:inline">Breytingahamur</span>

            <button
              type="button"
              onClick={() => restore()}
              aria-label="Afturkalla"
              title="Afturkalla"
              disabled={!undo.length}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 transition hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowUturnLeftIcon className="h-4 w-4" />{" "}
              <span className="hidden sm:inline">Afturkalla</span>
            </button>
            <button
              type="button"
              aria-label="Endurtaka"
              title="Endurtaka"
              disabled={!redo.length}
              onClick={() => restore(true)}
              className="rounded-full px-3 py-2 hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowUturnRightIcon className="h-4 w-4" />
            </button>
            <a
              aria-label="Stjórnborð"
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 transition hover:bg-white/10"
            >
              <Squares2X2Icon className="h-4 w-4" />{" "}
              <span className="hidden sm:inline">Stjórnborð</span>
            </a>
            <button
              type="button"
              onClick={() => setOn(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-medium text-[#2a2829] transition hover:bg-white/90"
            >
              <XMarkIcon className="h-4 w-4" /> Klára
            </button>
          </div>
        ) : null}
      </div>

      {!on && (
        <button
          data-editor-ui
          type="button"
          onClick={() => setOn(true)}
          aria-label="Breyta síðunni"
          title="Breyta síðunni"
          className="group fixed bottom-5 right-5 z-[150] flex h-14 items-center gap-2 rounded-full bg-[#00804a] px-4 font-sans text-white shadow-xl transition hover:bg-[#006b3e]"
        >
          <PencilIcon className="h-6 w-6" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-[8rem]">
            Breyta síðunni
          </span>
        </button>
      )}

      {/* "Manage list" buttons */}
      {on &&
        anchors.map((a) => (
          <button
            key={`${a.key}:${a.path}`}
            data-editor-ui
            type="button"
            onClick={() => setListing(a)}
            style={{
              top: Math.max(a.top, 96) + 8,
              left: Math.min(a.right, window.innerWidth) - 8,
            }}
            className="fixed z-[140] inline-flex -translate-x-full items-center gap-1.5 whitespace-nowrap rounded-full bg-[#00804a] px-3 py-1.5 font-sans text-xs font-medium text-white shadow-lg transition hover:bg-[#006b3e]"
          >
            <ListBulletIcon className="h-4 w-4" /> Raða / bæta við
          </button>
        ))}

      {/* Saved / undone */}
      {toast && (
        <div
          data-editor-ui
          role="status"
          className={`fixed left-1/2 top-6 z-[250] -translate-x-1/2 rounded-full px-4 py-2 font-sans text-sm text-white shadow-lg ${
            toast.tone === "error" ? "bg-red-700" : "bg-[#102f26]"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <CheckCircleIcon className="h-4 w-4 text-[#38ce86]" /> {toast.text}
          </span>
        </div>
      )}

      {editing && area && (
        <EditDialog
          key={`${editing.key}:${editing.path}`}
          type={editing.type}
          path={editing.path}
          folder={editing.key}
          value={editing.path ? getPath(area, editing.path) : area}
          onClose={() => setEditing(null)}
          onSave={(v) =>
            save(editing.key, editing.path ? setPath(area, editing.path, v) : v)
          }
          onDelete={
            removable
              ? async () => {
                  const res = await save(
                    editing.key,
                    setPath(
                      area,
                      removable.listPath,
                      removable.list.filter((_, i) => i !== removable.index),
                    ),
                  );
                  if (res.ok) setEditing(null);
                }
              : undefined
          }
        />
      )}

      {listing && Array.isArray(listItems) && (
        <ListDialog
          kind={listing.kind}
          items={listItems}
          min={listing.min}
          onClose={() => setListing(null)}
          onSave={(items) =>
            save(
              listing.key,
              setPath(content[listing.key], listing.path, items),
            )
          }
          onAdd={async () => {
            const items = [...listItems, NEW_ITEM[listing.kind]()];
            const res = await save(
              listing.key,
              setPath(content[listing.key], listing.path, items),
            );
            if (!res.ok) return;
            setListing(null);
            setEditing({
              key: listing.key,
              path: `${listing.path}.${items.length - 1}`,
              type: ITEM_TYPE[listing.kind],
            });
          }}
        />
      )}
    </>
  );
}
