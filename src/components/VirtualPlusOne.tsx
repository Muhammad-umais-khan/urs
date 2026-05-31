"use client";

import { useEffect, useRef, useState } from "react";
import {
    APP_TITLE,
    CONCERT_ARTIST,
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

    const toggleTheme = () => {
        const isDark = document.documentElement.classList.contains("dark");
        const next = isDark ? "light" : "dark";
        document.documentElement.classList.toggle("dark", next === "dark");
        try {
            localStorage.setItem("theme", next);
        } catch {
            // Ignore.
        }
    };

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
        <div className="relative min-h-dvh w-full overflow-hidden bg-linear-to-b from-[#fff0f5] via-white to-[#ffe4ee] dark:from-[#09090b] dark:via-[#09090b] dark:to-[#1a0b12]">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
            >
                <div className="absolute -top-32 -left-28 h-72 w-72 rounded-full bg-[#ffb6c1]/45 blur-3xl dark:bg-[#ffb6c1]/10" />
                <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-[#dc143c]/10 blur-3xl dark:bg-[#dc143c]/10" />
                <div className="absolute -bottom-32 -right-28 h-80 w-80 rounded-full bg-[#dc143c]/12 blur-3xl dark:bg-[#ffb6c1]/8" />
            </div>

            <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))]">
                <header className="text-center">
                    <div className="flex items-center justify-center gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold text-zinc-700 shadow-sm ring-1 ring-zinc-900/5 backdrop-blur dark:bg-zinc-950/50 dark:text-zinc-200 dark:ring-white/10">
                            <span className="h-2 w-2 rounded-full bg-[#dc143c] dark:bg-[#ffb6c1]" />
                            Virtual plus-one mode: ON
                        </div>

                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-2 text-xs font-semibold text-zinc-700 shadow-sm ring-1 ring-zinc-900/5 backdrop-blur transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#dc143c]/15 dark:bg-zinc-950/50 dark:text-zinc-200 dark:ring-white/10 dark:hover:bg-zinc-950/70 dark:focus-visible:ring-white/10"
                            aria-label="Toggle light or dark mode"
                            title="Toggle theme"
                        >
                            <MoonIcon className="h-4 w-4 dark:hidden" />
                            <SunIcon className="h-4 w-4 hidden dark:block" />
                            <span className="hidden sm:inline dark:hidden">Dark</span>
                            <span className="hidden dark:sm:inline">Light</span>
                        </button>
                    </div>

                    <div className="mt-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        Concert edition:{" "}
                        <span className="font-display text-[#dc143c] dark:text-[#ffb6c1]">
                            {CONCERT_ARTIST}
                        </span>
                    </div>

                    <h1 className="font-display mt-5 text-4xl leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
                        {APP_TITLE}
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                        For {TO_NAME}. Made with love by{" "}
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                            {FROM_NAME}
                        </span>
                        .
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

                <footer className="mt-8 text-center text-xs leading-5 text-zinc-500 dark:text-zinc-400">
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
                        <p className="text-base leading-7 text-zinc-800 dark:text-zinc-100">
                            {panel.text}
                        </p>
                        <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                            Tiny reminder from me: no pressure — just a quick sip.
                        </p>
                    </div>
                ) : (
                    <p className="text-base leading-7 text-zinc-800 dark:text-zinc-100">
                        {panel?.text}
                    </p>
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
            icon: "bg-[#dc143c]/10 text-[#a50f2a] ring-1 ring-[#dc143c]/20 dark:bg-[#dc143c]/15 dark:text-[#ffb6c1] dark:ring-[#ffb6c1]/15",
            ring: "focus-visible:ring-[#dc143c]/20 dark:focus-visible:ring-[#ffb6c1]/15",
        },
        sky: {
            icon: "bg-sky-500/10 text-sky-700 ring-1 ring-sky-500/20 dark:bg-sky-500/15 dark:text-sky-200 dark:ring-sky-400/20",
            ring: "focus-visible:ring-sky-500/30",
        },
        violet: {
            icon: "bg-[#ffb6c1]/30 text-[#a50f2a] ring-1 ring-[#ffb6c1]/50 dark:bg-[#ffb6c1]/10 dark:text-[#ffb6c1] dark:ring-[#ffb6c1]/20",
            ring: "focus-visible:ring-[#ffb6c1]/30 dark:focus-visible:ring-[#ffb6c1]/15",
        },
    };

    return (
        <button
            type="button"
            onClick={props.onClick}
            className={`group w-full rounded-3xl bg-white/80 p-4 text-left shadow-sm ring-1 ring-zinc-900/5 backdrop-blur transition hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 dark:bg-zinc-950/60 dark:ring-white/10 ${toneStyles[tone].ring}`}
        >
            <div className="flex items-center gap-4">
                <div
                    className={`grid h-11 w-11 place-items-center rounded-2xl ${toneStyles[tone].icon}`}
                >
                    {props.icon}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-semibold text-zinc-900 dark:text-zinc-50">
                        {props.title}
                    </div>
                    <div className="truncate text-sm text-zinc-500 dark:text-zinc-300">
                        {props.subtitle}
                    </div>
                </div>

                <ChevronRightIcon className="h-5 w-5 text-zinc-400 transition group-hover:translate-x-0.5 dark:text-zinc-500" />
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
                className="w-full max-w-md rounded-3xl bg-white/90 p-5 shadow-2xl ring-1 ring-black/5 backdrop-blur dark:bg-zinc-950/80 dark:ring-white/10"
                onClick={(e) => e.stopPropagation()}
                style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
            >
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                            {props.title}
                        </div>
                        <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                            Tap “{props.againLabel ?? "Another one"}” for a fresh one.
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={props.onClose}
                        className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-900/5 hover:text-zinc-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zinc-900/10 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50 dark:focus-visible:ring-white/10"
                        aria-label="Close"
                    >
                        <XIcon className="h-5 w-5" />
                    </button>
                </div>

                <div className="mt-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-900/5 dark:bg-zinc-950/60 dark:ring-white/10">
                    {props.children}
                </div>

                <div className="mt-5 flex gap-3">
                    {props.onAgain ? (
                        <button
                            type="button"
                            onClick={props.onAgain}
                            className="flex-1 rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zinc-900/20 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:ring-white/20"
                        >
                            {props.againLabel ?? "Another one"}
                        </button>
                    ) : null}

                    <button
                        type="button"
                        onClick={props.onClose}
                        className="flex-1 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-sm ring-1 ring-zinc-900/10 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-zinc-900/10 dark:bg-zinc-950/60 dark:text-zinc-50 dark:ring-white/10 dark:hover:bg-zinc-900/70 dark:focus-visible:ring-white/10"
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
                <div className="absolute inset-0 rounded-[1.4rem] border-2 border-zinc-900/15 bg-white/50 shadow-inner dark:border-white/10 dark:bg-white/5" />

                <div className="absolute inset-2 overflow-hidden rounded-[1.1rem] bg-white/25 dark:bg-white/5">
                    <div className="water-fill absolute inset-x-0 bottom-0 h-full translate-y-full bg-linear-to-t from-sky-500/70 via-cyan-300/70 to-cyan-200/70" />

                    <span className="water-bubble absolute bottom-6 left-6" />
                    <span className="water-bubble water-bubble-2 absolute bottom-9 left-14" />
                    <span className="water-bubble water-bubble-3 absolute bottom-4 left-16" />
                </div>

                <div className="absolute left-1/2 top-2 h-2 w-10 -translate-x-1/2 rounded-full bg-white/40 dark:bg-white/10" />
            </div>

            <div className="mt-3 text-center text-xs font-semibold text-zinc-600 dark:text-zinc-300">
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

function SunIcon(props: { className?: string }) {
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
            <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="M4.93 4.93l1.41 1.41" />
            <path d="M17.66 17.66l1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="M4.93 19.07l1.41-1.41" />
            <path d="M17.66 6.34l1.41-1.41" />
        </svg>
    );
}

function MoonIcon(props: { className?: string }) {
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
            <path d="M21 12.6A8.5 8.5 0 0 1 11.4 3a7 7 0 1 0 9.6 9.6z" />
        </svg>
    );
}
