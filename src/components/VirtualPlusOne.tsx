"use client";

import { useEffect, useRef, useState } from "react";
import {
  APP_TITLE,
  FROM_NAME,
  TO_NAME,
  boredItems,
  hydrationReminders,
  missYouNotes,
} from "@/lib/giftContent";

type PanelState =
  | {
      kind: "bored";
      label: string;
      text: string;
    }
  | {
      kind: "miss";
      label: string;
      text: string;
    }
  | {
      kind: "hydration";
      label: string;
      text: string;
      animationKey: number;
    };

function pickDifferentIndex(length: number, lastIndex: number | null): number {
  if (length <= 1) return 0;

  let idx = Math.floor(Math.random() * length);
  if (lastIndex === null) return idx;

  // Avoid immediate repeats.
  while (idx === lastIndex) {
    idx = Math.floor(Math.random() * length);
  }

  return idx;
}

export default function VirtualPlusOne() {
  const [panel, setPanel] = useState<PanelState | null>(null);

  const lastBoredIndex = useRef<number | null>(null);
  const lastMissIndex = useRef<number | null>(null);
  const lastHydrationIndex = useRef<number | null>(null);
  const hydrationAnimationKey = useRef(0);

  const closePanel = () => setPanel(null);

  const openPanel = (next: PanelState) => {
    // Gentle mobile haptic (when supported).
    try {
      navigator.vibrate?.(12);
    } catch {
      // Ignore.
    }

    setPanel(next);
  };

  const showBored = () => {
    const idx = pickDifferentIndex(boredItems.length, lastBoredIndex.current);
    lastBoredIndex.current = idx;

    const item = boredItems[idx];

    openPanel({
      kind: "bored",
      label: item.kind === "joke" ? "Silly joke" : "Sweet memory",
      text: item.text,
    });
  };

  const showMissYou = () => {
    const idx = pickDifferentIndex(missYouNotes.length, lastMissIndex.current);
    lastMissIndex.current = idx;

    openPanel({
      kind: "miss",
      label: `A note from ${FROM_NAME}`,
      text: missYouNotes[idx] ?? "",
    });
  };

  const showHydration = () => {
    const idx = pickDifferentIndex(
      hydrationReminders.length,
      lastHydrationIndex.current,
    );
    lastHydrationIndex.current = idx;

    hydrationAnimationKey.current += 1;

    openPanel({
      kind: "hydration",
      label: "Hydration check",
      text: hydrationReminders[idx] ?? "",
      animationKey: hydrationAnimationKey.current,
    });
  };

  const onAgain =
    panel?.kind === "bored"
      ? showBored
      : panel?.kind === "miss"
        ? showMissYou
        : panel?.kind === "hydration"
          ? showHydration
          : undefined;

  useEffect(() => {
    if (!panel) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [panel]);

  useEffect(() => {
    if (!panel) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [panel]);

  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-linear-to-b from-rose-50 via-white to-indigo-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-28 h-72 w-72 rounded-full bg-rose-300/45 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-fuchsia-200/35 blur-3xl" />
        <div className="absolute -bottom-32 -right-28 h-80 w-80 rounded-full bg-indigo-300/40 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-10">
        <header className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold text-zinc-700 shadow-sm ring-1 ring-zinc-900/5 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            Virtual plus-one mode: ON
          </div>

          <h1 className="font-display mt-5 text-4xl leading-tight tracking-tight text-zinc-900">
            {APP_TITLE}
          </h1>

          <p className="mt-2 text-sm leading-6 text-zinc-600">
            For {TO_NAME}. Made with love by{" "}
            <span className="font-semibold text-zinc-800">{FROM_NAME}</span>.
            <br />
            Tap a button anytime you need a little company.
          </p>
        </header>

        <section className="mt-8 space-y-4">
          <ActionButton
            title="Press if you’re bored in line"
            subtitle="A silly joke or a sweet memory"
            tone="rose"
            icon={<SparkIcon className="h-5 w-5" />}
            onClick={showBored}
          />

          <ActionButton
            title="Press for Hydration"
            subtitle="A tiny water reminder + cute glass"
            tone="sky"
            icon={<DropletIcon className="h-5 w-5" />}
            onClick={showHydration}
          />

          <ActionButton
            title="Miss You"
            subtitle="A sweet note from me"
            tone="violet"
            icon={<HeartIcon className="h-5 w-5" />}
            onClick={showMissYou}
          />
        </section>

        <footer className="mt-8 text-center text-xs leading-5 text-zinc-500">
          Tip: This page works great one-handed. If you want, add it to your Home
          Screen.
        </footer>
      </div>

      <Sheet
        open={panel !== null}
        title={panel?.label ?? ""}
        onClose={closePanel}
        onAgain={onAgain}
        againLabel={panel?.kind === "hydration" ? "Hydrate again" : "Another one"}
      >
        {panel?.kind === "hydration" ? (
          <div className="space-y-5">
            <WaterGlass key={panel.animationKey} />
            <p className="text-base leading-7 text-zinc-800">{panel.text}</p>
            <p className="text-xs leading-5 text-zinc-500">
              Tiny reminder from me: no pressure — just a quick sip.
            </p>
          </div>
        ) : (
          <p className="text-base leading-7 text-zinc-800">{panel?.text}</p>
        )}
      </Sheet>
    </div>
  );
}

function ActionButton(props: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  tone: "rose" | "sky" | "violet";
  onClick: () => void;
}) {
  const tone = props.tone;

  const toneStyles: Record<typeof tone, { icon: string; ring: string }> = {
    rose: {
      icon: "bg-rose-500/10 text-rose-700 ring-1 ring-rose-500/20",
      ring: "focus-visible:ring-rose-500/30",
    },
    sky: {
      icon: "bg-sky-500/10 text-sky-700 ring-1 ring-sky-500/20",
      ring: "focus-visible:ring-sky-500/30",
    },
    violet: {
      icon: "bg-violet-500/10 text-violet-700 ring-1 ring-violet-500/20",
      ring: "focus-visible:ring-violet-500/30",
    },
  };

  return (
    <button
      type="button"
      onClick={props.onClick}
      className={`group w-full rounded-3xl bg-white/80 p-4 text-left shadow-sm ring-1 ring-zinc-900/5 backdrop-blur transition hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 ${toneStyles[tone].ring}`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`grid h-11 w-11 place-items-center rounded-2xl ${toneStyles[tone].icon}`}
        >
          {props.icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="truncate text-base font-semibold text-zinc-900">
            {props.title}
          </div>
          <div className="truncate text-sm text-zinc-500">{props.subtitle}</div>
        </div>

        <ChevronRightIcon className="h-5 w-5 text-zinc-400 transition group-hover:translate-x-0.5" />
      </div>
    </button>
  );
}

function Sheet(props: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onAgain?: () => void;
  againLabel?: string;
}) {
  if (!props.open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center"
      onClick={props.onClose}
      role="dialog"
      aria-modal="true"
      aria-label={props.title}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white/90 p-5 shadow-2xl ring-1 ring-black/5 backdrop-blur"
        onClick={(e) => e.stopPropagation()}
        style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              {props.title}
            </div>
            <div className="mt-1 text-sm text-zinc-600">
              Tap “{props.againLabel ?? "Another one"}” for a fresh one.
            </div>
          </div>

          <button
            type="button"
            onClick={props.onClose}
            className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-900/5 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zinc-900/10"
            aria-label="Close"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-900/5">
          {props.children}
        </div>

        <div className="mt-5 flex gap-3">
          {props.onAgain ? (
            <button
              type="button"
              onClick={props.onAgain}
              className="flex-1 rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zinc-900/20"
            >
              {props.againLabel ?? "Another one"}
            </button>
          ) : null}

          <button
            type="button"
            onClick={props.onClose}
            className="flex-1 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-900/10 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zinc-900/10"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function WaterGlass() {
  return (
    <div className="mx-auto w-fit">
      <div className="relative h-44 w-28">
        <div className="absolute inset-0 rounded-[1.4rem] border-2 border-zinc-900/15 bg-white/50 shadow-inner" />

        <div className="absolute inset-2 overflow-hidden rounded-[1.1rem] bg-white/25">
          <div className="water-fill absolute inset-x-0 bottom-0 h-full translate-y-full bg-linear-to-t from-sky-500/70 via-cyan-300/70 to-cyan-200/70" />

          <span className="water-bubble absolute bottom-6 left-6" />
          <span className="water-bubble water-bubble-2 absolute bottom-9 left-14" />
          <span className="water-bubble water-bubble-3 absolute bottom-4 left-16" />
        </div>

        <div className="absolute left-1/2 top-2 h-2 w-10 -translate-x-1/2 rounded-full bg-white/40" />
      </div>

      <div className="mt-3 text-center text-xs font-semibold text-zinc-600">
        sip. sip.
      </div>
    </div>
  );
}

function SparkIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M12 2l1.2 4.6L18 8l-4.8 1.4L12 14l-1.2-4.6L6 8l4.8-1.4L12 2z" />
      <path d="M5 14l.6 2.2L8 17l-2.4.8L5 20l-.6-2.2L2 17l2.4-.8L5 14z" />
      <path d="M19 13l.8 3L23 17l-3.2 1L19 21l-.8-3L15 17l3.2-1L19 13z" />
    </svg>
  );
}

function DropletIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z" />
    </svg>
  );
}

function HeartIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M20.5 5.9a5 5 0 0 0-7.1 0L12 7.3l-1.4-1.4a5 5 0 0 0-7.1 7.1l1.4 1.4L12 21.5l7.1-7.1 1.4-1.4a5 5 0 0 0 0-7.1z" />
    </svg>
  );
}

function ChevronRightIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function XIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
      aria-hidden="true"
    >
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}
