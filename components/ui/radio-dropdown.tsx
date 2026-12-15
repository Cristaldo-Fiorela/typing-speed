"use client";

import { RadioDropdownProps } from "@/types/component-types";
import { useEffect, useRef, useState } from "react";

export function RadioDropdown<T extends string>({
    list,
    value,
    handleChange,
    label = "Options",
    className = "",
}: RadioDropdownProps<T>) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        const onOutside = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        const onEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };

        document.addEventListener("mousedown", onOutside);
        document.addEventListener("keydown", onEsc);
        return () => {
            document.removeEventListener("mousedown", onOutside);
            document.removeEventListener("keydown", onEsc);
        };
    }, [open]);

    return (
        <div ref={ref} className={`relative w-full ${className}`}>
            {/* DROPDOWN BUTTON */}
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
                className="flex min-w-32 items-center justify-center gap-2 rounded-md border border-neutral-500 bg-neutral-950/90 px-3 py-1.5 text-sm font-medium text-neutral-100 hover:border-neutral-400 w-full"
            >
                <span className="capitalize">{value}</span>
                <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`size-3.5 shrink-0 text-neutral-300 ${
                        open ? "rotate-180" : ""
                    }`}
                >
                    <path d="m4 6 4 4 4-4" />
                </svg>
            </button>

            {/* DROPDOWN MENU */}
            {open && (
                <div
                    role="radiogroup"
                    aria-label={label}
                    className="absolute left-0 z-30 mt-1.5 w-full divide-y divide-neutral-700 overflow-hidden rounded-md border border-neutral-600 bg-neutral-900 shadow-xl"
                >
                    {list.map((item) => {
                        const checked = item === value;
                        return (
                            <button
                                key={item}
                                type="button"
                                role="radio"
                                aria-checked={checked}
                                onClick={() => {
                                    handleChange(item);
                                    setOpen(false);
                                }}
                                className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-neutral-100 transition hover:bg-neutral-800"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                                        checked
                                            ? "border-blue-500"
                                            : "border-neutral-400"
                                    }`}
                                >
                                    {checked && (
                                        <span className="size-2 rounded-full bg-blue-500" />
                                    )}
                                </span>
                                <span className="capitalize">{item}</span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
