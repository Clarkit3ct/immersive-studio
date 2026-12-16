"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ticketBar } from "@/lib/content/site";

// The "get tickets" bar for a public event at the studio.
// What it says and when it stops showing live in lib/content/site.ts (ticketBar).
// Closing it is remembered on that device until the next event (a new id).
//
// Three looks while Roger picks one, chosen with ?bar=top | bottom | card.
// Once one is approved the other two and this switch come out.

type Look = "top" | "bottom" | "card";
const looks: Look[] = ["top", "bottom", "card"];

function CloseButton({ onClose, className }: { onClose: () => void; className: string }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close the tickets notice"
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${className}`}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.25" fill="none" />
      </svg>
    </button>
  );
}

// A small looping picture for the bar: a snowball arcs across a night sky,
// bursts, and snow keeps falling. Still for anyone who asks for less motion.
function SnowballIcon() {
  const flakes = [
    [9, 1.4, 0], [19, 1, 1.3], [30, 1.6, 0.6], [41, 1.1, 2.1], [49, 1.4, 1.0], [25, 0.9, 2.7],
  ];
  return (
    <svg
      viewBox="0 0 56 56"
      aria-hidden="true"
      className="h-11 w-11 shrink-0 rounded-full bg-onyx ring-1 ring-onyx/15 md:h-14 md:w-14"
    >
      {flakes.map(([x, r, delay]) => (
        <circle
          key={x}
          cx={x}
          cy={-3}
          r={r}
          fill="#f7f7f3"
          opacity="0.75"
          className="ticket-flake"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
      <path d="M0 47 Q14 41 28 45 T56 43 V56 H0 Z" fill="#f7f7f3" />
      {/* Across at a steady speed, up and down on its own curve: together a true throw arc. */}
      <g className="ticket-snowball-x">
        <g className="ticket-snowball-y">
          {/* On landing the ball flattens outward and fades: the splat. */}
          <g className="ticket-snowball-splat">
            <circle cx="0" cy="0" r="6.5" fill="#f7f7f3" />
            <circle cx="-2" cy="-2" r="2" fill="#ffffff" />
          </g>
        </g>
      </g>
      <g className="ticket-burst" fill="#f7f7f3">
        <circle cx="42" cy="27" r="1.8" style={{ "--tx": "-11px", "--ty": "-9px" } as React.CSSProperties} />
        <circle cx="42" cy="27" r="1.4" style={{ "--tx": "-3px", "--ty": "-14px" } as React.CSSProperties} />
        <circle cx="42" cy="27" r="1.7" style={{ "--tx": "8px", "--ty": "-11px" } as React.CSSProperties} />
        <circle cx="42" cy="27" r="1.3" style={{ "--tx": "11px", "--ty": "-2px" } as React.CSSProperties} />
        <circle cx="42" cy="27" r="1.6" style={{ "--tx": "-13px", "--ty": "1px" } as React.CSSProperties} />
        <circle cx="42" cy="27" r="1.3" style={{ "--tx": "-7px", "--ty": "9px" } as React.CSSProperties} />
        <circle cx="42" cy="27" r="1.5" style={{ "--tx": "6px", "--ty": "8px" } as React.CSSProperties} />
      </g>
    </svg>
  );
}

export function TicketBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState<Look | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const asked = new URLSearchParams(window.location.search).get("bar") as Look | null;
      const preview = asked !== null && looks.includes(asked);
      const over = Date.now() > new Date(ticketBar.showUntil).getTime();
      let closed = false;
      try {
        closed = window.localStorage.getItem("ticket-bar-closed") === ticketBar.id;
      } catch {}
      if (!ticketBar.enabled || over) return;
      if (closed && !preview) return;
      setLook(preview ? asked : "top");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // The top bar takes real room: the header and the page both move down by its height.
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (look !== "top" || !el) {
      root.style.removeProperty("--ticket-bar-h");
      return;
    }
    const set = () => root.style.setProperty("--ticket-bar-h", `${el.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--ticket-bar-h");
    };
  }, [look]);

  if (!look) return null;

  const close = () => {
    try {
      window.localStorage.setItem("ticket-bar-closed", ticketBar.id);
    } catch {}
    setLook(null);
  };

  const link = { href: ticketBar.href, target: "_blank", rel: "noopener" } as const;

  if (look === "top") {
    return (
      <div
        ref={ref}
        role="region"
        aria-label="Event tickets"
        className="fixed inset-x-0 top-0 z-[60] bg-beige text-onyx"
      >
        <div className="mx-auto flex w-full max-w-[110rem] items-center gap-3 py-2.5 pl-4 pr-2 md:gap-5 md:py-3 md:pl-12 md:pr-8">
          <Link href={ticketBar.pageHref} className="group flex min-w-0 flex-1 items-center gap-3 md:gap-4">
            <SnowballIcon />
            <span className="flex min-w-0 flex-col md:flex-row md:items-baseline md:gap-3">
              <span className="truncate text-[1.0625rem] font-bold leading-6 group-hover:underline group-hover:underline-offset-4 md:text-[1.25rem]">
                {ticketBar.name}
              </span>
              <span className="truncate text-[0.875rem] leading-5 text-onyx/75 md:text-[1rem]">
                {ticketBar.when}
              </span>
            </span>
          </Link>
          <a
            {...link}
            className="shrink-0 whitespace-nowrap rounded-[2px] bg-onyx px-4 py-2.5 text-[0.9375rem] font-medium text-off-white transition-colors hover:bg-black md:px-6 md:py-3 md:text-[1rem]"
          >
            {ticketBar.action} →
          </a>
          <CloseButton onClose={close} className="hover:bg-onyx/10" />
        </div>
      </div>
    );
  }

  if (look === "bottom") {
    return (
      <div
        role="region"
        aria-label="Event tickets"
        className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-2xl items-center gap-2 rounded-[4px] bg-onyx py-2 pl-5 pr-2 text-off-white shadow-[0_12px_40px_rgba(0,0,0,0.35)] ring-1 ring-off-white/15"
      >
        <a {...link} className="group flex min-w-0 flex-1 items-center justify-between gap-4">
          <span className="min-w-0 text-[0.9375rem] leading-5">
            <span className="block font-medium">{ticketBar.name}</span>
            <span className="block text-off-white/65">{ticketBar.when}</span>
          </span>
          <span className="whitespace-nowrap rounded-[2px] bg-off-white px-4 py-2.5 text-[0.875rem] font-medium text-onyx group-hover:bg-white">
            {ticketBar.action} →
          </span>
        </a>
        <CloseButton onClose={close} className="text-off-white/70 hover:bg-off-white/10 hover:text-off-white" />
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Event tickets"
      className="fixed inset-x-3 bottom-3 z-[60] rounded-[4px] bg-off-white p-5 pr-12 text-onyx shadow-[0_12px_40px_rgba(0,0,0,0.28)] ring-1 ring-onyx/10 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[22rem]"
    >
      <CloseButton onClose={close} className="absolute right-1.5 top-1.5 text-onyx/60 hover:bg-onyx/10 hover:text-onyx" />
      <p className="text-label text-onyx/55">{ticketBar.eyebrow}</p>
      <p className="mt-1 font-serif text-[1.75rem] leading-[1.1]">{ticketBar.name}</p>
      <p className="mt-2 text-[0.9375rem] leading-6 text-onyx/75">
        {ticketBar.when}. {ticketBar.line}
      </p>
      <a
        {...link}
        className="mt-4 inline-block rounded-[2px] bg-onyx px-5 py-3 text-[0.875rem] font-medium text-off-white hover:bg-black"
      >
        {ticketBar.action} →
      </a>
    </div>
  );
}
