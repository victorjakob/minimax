"use client";
import styles from "./Motion.module.css";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const screens = [
  ["home", "Heim", "Heimaskjár MiniMax með skanna og stöðu kvittana"],
  ["login", "Innskráning", "Innskráningarskjár MiniMax"],
];

export default function Phone() {
  const [selected, setSelected] = useState("home");
  const touch = useRef(null);

  const stage = useRef(null);
  useEffect(() => {
    const node = stage.current;
    if (!window.IntersectionObserver) {
      node.dataset.ready = "true";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.intersectionRatio >= 0.75 ||
          entry.intersectionRect.height >= window.innerHeight * 0.8
        ) {
          node.dataset.ready = "true";
          observer.disconnect();
        }
      },
      { threshold: [0, 0.75] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function tilt(event) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const dx = (event.clientX - rect.left) / rect.width - 0.5;
    const dy = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--turn", dx * 9 + "deg");
    node.style.setProperty("--pitch", -dy * 6 + "deg");
  }

  return (
    <figure className="relative isolate flex flex-col items-center gap-6">
      <div
        ref={stage}
        className={styles.stage}
        onPointerMove={tilt}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty("--turn");
          currentTarget.style.removeProperty("--pitch");
        }}
        onTouchStart={({ touches }) => {
          touch.current = touches.length === 1 ? touches[0] : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!touch.current) return;
          const dx = changedTouches[0].clientX - touch.current.clientX;
          const dy = changedTouches[0].clientY - touch.current.clientY;
          touch.current = null;
          if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.5))
            setSelected(dx < 0 ? "login" : "home");
        }}
      >
        <div aria-hidden="true" className={styles.halo} />
        <div className={styles.device}>
          <div className="relative aspect-[525/1094] w-[var(--phone-width)] overflow-hidden rounded-[18%/9%] bg-main shadow-[0_30px_45px_-18px_#06432e66,0_6px_12px_#06432e1a]">
            {screens.map(([id, , alt]) => (
              <Image
                key={id}
                src={`/mini-${id}.webp`}
                alt={alt}
                width={600}
                height={1304}
                draggable={false}
                unoptimized
                priority={id === "home"}
                aria-hidden={id !== selected}
                className={`absolute -left-[7.15%] -top-[9.6%] w-[114.3%] max-w-none motion-safe:transition-opacity motion-safe:duration-500 ${id === selected ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </div>
        {selected === "home" && (
          <div className={styles.scan} aria-hidden="true">
            <svg
              viewBox="0 0 80 80"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g className={styles.paper}>
                <path
                  d="M24 16h32v48l-5-3-6 3-5-3-5 3-6-3-5 3Z"
                  fill="#e1f8ed"
                  stroke="#88d3ad"
                />
                <path
                  d="M31 26h18m-18 7h11m-11 7h18m-18 10h7m7 0h4"
                  stroke="#00804a"
                  strokeWidth="2.5"
                />
                <path
                  d="M12 26v-9q0-5 5-5h9m28 0h9q5 0 5 5v9m0 28v9q0 5-5 5h-9m-28 0h-9q-5 0-5-5v-9"
                  stroke="#00804a"
                  strokeWidth="2"
                />
                <path
                  className={styles.beam}
                  d="M9 16h62"
                  stroke="#00ba72"
                  strokeWidth="3"
                />
              </g>
              <g className={styles.done}>
                <circle cx="40" cy="40" r="26" fill="#00804a" />
                <path
                  d="m28 40 8 8 16-17"
                  pathLength="1"
                  stroke="white"
                  strokeWidth="4"
                />
              </g>
            </svg>
          </div>
        )}
      </div>
      <div
        role="group"
        aria-label="Veldu skjámynd"
        className={styles.switcher}
        data-screen={selected}
      >
        {screens.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => setSelected(id)}
            className="relative rounded-full py-2.5 aria-pressed:text-white motion-safe:transition-colors"
          >
            {label}
          </button>
        ))}
      </div>
    </figure>
  );
}
