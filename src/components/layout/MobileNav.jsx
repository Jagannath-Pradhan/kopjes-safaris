"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function MobileNav({ links }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-11 items-center rounded-full border border-stone/30 px-4 text-sm font-semibold"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-night px-5 pb-10 pt-6"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-stone/15">
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl font-semibold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/tailor-made"
            onClick={() => setOpen(false)}
            className="mt-8 flex justify-center rounded-full bg-gold px-6 py-3.5 font-semibold text-night"
          >
            Plan my safari
          </Link>
        </nav>
      )}
    </div>
  );
}
