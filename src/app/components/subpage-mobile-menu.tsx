"use client";

import { useState } from "react";

const MENU_LINKS = [
  { href: "/", label: "Lobby & Games" },
  { href: "/games", label: "Games Catalog" },
  { href: "/blog", label: "Blog" },
  { href: "/how-to-play", label: "How to Play" },
  { href: "/download-app", label: "Download App" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Support" },
];

/** Mobile hamburger menu toggle and navigation drawer for subpages. */
export default function SubpageMobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="w-9.5 h-9.5 border border-solid border-color-013 flex rounded-[10px] justify-center items-center text-color-004 [font-family:Arial] text-lg leading-[1.3125rem] text-center bg-border cursor-pointer"
        data-cid="n43"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        <i className="block min-w-0 [font-family:'Font_Awesome_6_Free'] font-black leading-[1.125rem] before:content-[''] before:text-color-004 before:text-lg before:font-black before:leading-[1.125rem] before:text-center" data-cid="n44" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[10000] lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-[#060916] border-l border-border p-5 flex flex-col gap-4 z-10 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="font-black text-base [font-family:Outfit,_sans-serif] text-color-004">
                {"CHARI "}
                <span className="text-primary">JACKPOT</span>
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg bg-surface text-muted-foreground hover:text-color-004 text-xl flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            </div>

            <nav className="flex flex-col gap-1.5">
              {MENU_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-bold text-color-001 hover:bg-surface hover:text-primary border border-transparent hover:border-border transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-border flex flex-col gap-2.5">
              <a
                href="/?action=login"
                onClick={() => setOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl border border-surface-2 bg-surface text-center text-sm font-bold text-color-004"
              >
                Log In
              </a>
              <a
                href="/?action=signup"
                onClick={() => setOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl text-center text-sm font-black uppercase text-color-002"
                style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }}
              >
                Get $3 Freeplay
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
