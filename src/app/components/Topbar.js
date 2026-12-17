"use client";

import { useEffect, useRef, useState } from "react";

import Link, { ActionLink } from "./SiteLink";
import Image from "next/image";
import {
  Bars2Icon,
  XMarkIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";

const links = ["navApp", "navServices", "navAbout", "navContact"];

export default function Topbar() {
  const menu = useRef(null);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => menu.current?.close();
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", update);
      desktop.removeEventListener("change", close);
    };
  }, []);

  return (
    <header
      className={`navbar fixed inset-x-0 top-0 z-50 text-main ${compact ? "is-compact h-20" : "h-24 lg:h-28"}`}
    >
      <div className="mx-auto flex h-full w-[89%] max-w-6xl items-center justify-between">
        <Link
          href="/"
          aria-label="MiniMax – forsíða"
          className="flex items-center"
        >
          <Image
            src="/brand/minimax-larett-litur.svg"
            alt="MiniMax"
            width={748}
            height={160}
            priority
            className="mm-logo h-8 w-auto md:h-10"
          />
        </Link>
        <nav
          aria-label="Aðalvalmynd"
          className="hidden items-center gap-10 lg:flex"
        >
          {links.map((id) => (
            <ActionLink
              key={id}
              id={id}
              nav
              className={
                id === "navContact"
                  ? "mm-cta rounded-full bg-brand-dark px-7 py-3 font-semibold text-white hover:bg-brand-darker"
                  : "mm-nav-link font-semibold"
              }
            />
          ))}
        </nav>
        <button
          aria-label="Opna valmynd"
          aria-haspopup="dialog"
          aria-controls="site-menu"
          className="-mr-2 rounded-full p-2 hover:bg-emerald-50 lg:hidden"
          onClick={() => menu.current.showModal()}
        >
          <Bars2Icon className="h-7 w-7" />
        </button>
      </div>
      <dialog
        ref={menu}
        id="site-menu"
        aria-label="Valmynd"
        className="mm-menu"
        onClick={(event) => {
          if (event.target === event.currentTarget) menu.current.close();
        }}
      >
        <div className="flex min-h-full flex-col px-7 pb-8">
          <div className="flex h-24 items-center justify-between">
            <Image
              src="/brand/minimax-larett-litur.svg"
              width={748}
              height={160}
              alt="MiniMax"
              className="h-7 w-auto"
            />
            <button
              aria-label="Loka valmynd"
              onClick={() => menu.current.close()}
              className="rounded-full bg-emerald-50 p-3"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Aðalvalmynd" className="my-8">
            {["navHome", ...links].map((id, index) => (
              <ActionLink
                key={id}
                id={id}
                nav
                style={{ "--order": index }}
                onClick={() => menu.current.close()}
                className="flex items-center justify-between border-b border-emerald-950/10 py-5 text-xl font-semibold tracking-tight aria-[current=page]:text-brand-dark"
                suffix={
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="h-5 w-5 text-brand-dark"
                  />
                }
              />
            ))}
          </nav>
          <p className="mt-auto text-sm text-brand-darker">
            © {new Date().getFullYear()} MiniMax
          </p>
        </div>
      </dialog>
    </header>
  );
}
