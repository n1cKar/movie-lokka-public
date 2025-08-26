"use client";

import { PropsWithChildren, useEffect } from "react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
}

export default function Modal({ open, onClose, title, children }: PropsWithChildren<ModalProps>) {
    useEffect(() => {
        function onEsc(e: KeyboardEvent) {
            if (e.key === "Escape") onClose();
        }
        if (open) document.addEventListener("keydown", onEsc);
        return () => document.removeEventListener("keydown", onEsc);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <div
                className="relative card w-full max-w-2xl p-5"
                onClick={(e) => e.stopPropagation()}
            >
                {title && <h3 className="text-xl font-semibold mb-3">{title}</h3>}
                <div className="space-y-4">{children}</div>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl border border-zinc-700 text-zinc-300 hover:bg-zinc-800 transition"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
}
