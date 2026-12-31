"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { MenuDialog } from "./MenuDialog";

/**
 * What the bar sits on: the top of the page, the page itself or a black section.
 */
type Ground = "top" | "page" | "dark";

const grounds: Record<Ground, string> = {
  top: "border-transparent text-foreground",
  page: "border-border bg-background/90 text-foreground backdrop-blur-sm",
  dark: "border-white/10 bg-foreground/90 text-background backdrop-blur-sm",
};

export function NavBar() {
  const [ground, setGround] = useState<Ground>("top");
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const read = () => {
      const under = [
        ...document.querySelectorAll<HTMLElement>("[data-nav]"),
      ].find((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return top <= 32 && bottom > 32;
      });
      const named = under?.dataset.nav as Ground | undefined;
      setGround(named ?? (window.scrollY > 10 ? "page" : "top"));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          grounds[ground]
        )}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-5xl items-center justify-between px-8 py-5"
        >
          <Link href="/" className="text-base font-semibold tracking-tight">
            Ricardo Ramirez
          </Link>

          <div className="hidden items-center gap-8 text-sm md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="underline decoration-transparent underline-offset-8 transition-colors hover:decoration-current"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => drawer.current?.showModal()}
            className="-mr-3 px-3 py-2 text-sm font-medium md:hidden"
          >
            Menu
          </button>
        </nav>
      </header>
      <MenuDialog ref={drawer} />
    </>
  );
}
