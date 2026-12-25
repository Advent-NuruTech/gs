"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { MoreVertical, X } from "lucide-react";

const navigationLinks = [
  { href: "/serve", label: "Home" },
  { href: "/serve/about", label: "About SERVE" },
  { href: "/serve/interviews", label: "Stories & interviews" },
  { href: "/serve#journey", label: "Programme lineup" },
  { href: "/serve#method", label: "Our approach" },
  { href: "/serve/timetable", label: "Programme lineup" },
  { href: "/serve/seven-pillars", label: "Seven Pillars" },
  { href: "/serve/baptismal-vows", label: "Baptismal vows" },
  { href: "/serve/fundamental-principles", label: "Fundamental principles" },
  { href: "/serve/library", label: "Learning library" },
  { href: "/serve/donate", label: "Support SERVE" },
  { href: "/serve/register", label: "Book an interview" },
];

export default function ServeQuickNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const focusableElements = panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (!focusableElements?.length) {
          event.preventDefault();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      trigger?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label="Open quick navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-[#a5ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
      >
        <MoreVertical className="h-5 w-5" aria-hidden="true" />
      </button>

      {isOpen ? createPortal(
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Close quick navigation"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/60"
          />
          <aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col border-l border-white/10 bg-[#06182b] p-5 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-black text-[#a5ff00]">SERVE*</p>
                <p className="text-xs text-white/60">Quick navigation</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close quick navigation"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-[#a5ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5ff00]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="SERVE pages" className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-4">
              <ul className="space-y-1">
                {navigationLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-lg px-3 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-[#a5ff00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a5ff00]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
