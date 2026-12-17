"use client";

import { defaultLinks } from "@/app/lib/content/links";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { MotionConfig } from "framer-motion";

const Links = createContext(defaultLinks);
const Navigation = createContext(null);

export function SiteNavigation({ children, links }) {
  const pathname = usePathname();
  const router = useRouter();
  const pending = useRef(null);

  // Keep previously shared homepage bookmarks working.
  useEffect(() => {
    if (pathname === "/" && window.location.hash === "#appid") {
      router.replace("/app");
    }
  }, [pathname, router]);

  // Release the old snapshot as soon as Next commits the new route.
  useLayoutEffect(() => {
    pending.current?.();
    return () => pending.current?.();
  }, [pathname]);

  function navigate(event, href) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.currentTarget.target ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      href.split("#")[0] === pathname ||
      pending.current
    )
      return;
    event.preventDefault();
    document.startViewTransition(
      () =>
        new Promise((resolve) => {
          // Never keep a slow or cancelled navigation frozen behind a snapshot.
          const timer = window.setTimeout(finish, 400);
          function finish() {
            window.clearTimeout(timer);
            pending.current = null;
            resolve();
          }
          pending.current = finish;
          router.push(href);
        }),
    );
  }

  return (
    <Navigation.Provider value={navigate}>
      <Links.Provider value={links}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </Links.Provider>
    </Navigation.Provider>
  );
}

export default function SiteLink({ href, onClick, ...props }) {
  const pathname = usePathname();
  const navigate = useContext(Navigation);
  // Native anchors keep keyboard focus, hash history and smooth scrolling.
  if (!href.startsWith("/") || href.startsWith(pathname + "#")) {
    return <a href={href} onClick={onClick} {...props} />;
  }
  return (
    <Link
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        navigate?.(event, href);
      }}
    />
  );
}

export function ActionLink({ id, prefix, suffix, caption, nav, ...props }) {
  const { label, href } = useContext(Links)[id];
  const pathname = usePathname();
  return (
    <SiteLink
      href={href}
      data-edit={`settings:links.${id}`}
      data-edit-type="link"
      aria-current={nav && pathname === href ? "page" : undefined}
      {...props}
    >
      {prefix}
      <span>
        {caption && (
          <small className="block text-xs font-normal">{caption}</small>
        )}
        {label}
      </span>
      {suffix}
    </SiteLink>
  );
}
