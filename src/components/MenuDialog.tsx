import Link from "next/link";
import type { RefObject } from "react";
import { navLinks } from "@/lib/nav";

/** The phone menu. It wipes in like the next page. */
export function MenuDialog({
  ref,
}: {
  ref: RefObject<HTMLDialogElement | null>;
}) {
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="menu-open bg-foreground text-background m-0 h-dvh max-h-none w-full max-w-none px-8 py-5"
    >
      <div className="flex items-center justify-between">
        <span className="text-base font-semibold tracking-tight">
          Ricardo Ramirez
        </span>
        <button
          type="button"
          onClick={close}
          className="-mr-3 px-3 py-2 text-sm font-medium"
        >
          Close
        </button>
      </div>
      <div className="mt-16 flex flex-col gap-6">
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={close}
            className="text-5xl font-semibold tracking-tight"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </dialog>
  );
}
