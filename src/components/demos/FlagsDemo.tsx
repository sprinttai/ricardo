"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const states = ["A", "B", "C"];
const modules = [
  "Election management",
  "Voter information",
  "Results reporting",
  "Voter registration",
];

const initial = [
  [true, true, true],
  [true, false, true],
  [true, true, false],
  [true, false, false],
];

export function FlagsDemo() {
  const [flags, setFlags] = useState(initial);
  const on = flags.flat().filter(Boolean).length;

  const toggle = (row: number, col: number) =>
    setFlags(
      flags.map((r, i) =>
        i === row ? r.map((v, j) => (j === col ? !v : v)) : r
      )
    );

  return (
    <div className="flex h-full flex-col bg-white p-6 md:p-10">
      <p className="text-2xl font-semibold tracking-tight md:text-3xl">
        One product, three states
      </p>
      <p className="text-muted mt-3 text-base">
        Flip a switch to give a state a module. No new codebase.
      </p>

      <table className="mt-6 w-full text-left md:mt-8">
        <thead>
          <tr className="border-foreground border-b text-sm">
            <th scope="col" className="pb-3 font-medium">
              Module
            </th>
            {states.map((s) => (
              <th
                key={s}
                scope="col"
                className="w-16 pb-3 text-center font-medium md:w-24"
              >
                <span className="sr-only md:not-sr-only">State </span>
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {modules.map((m, row) => (
            <tr key={m} className="border-border border-b">
              <th
                scope="row"
                className="py-4 pr-2 text-base leading-snug font-medium md:text-lg"
              >
                {m}
              </th>
              {states.map((s, col) => (
                <td key={s} className="text-center">
                  <Switch
                    on={flags[row][col]}
                    label={`${m} for State ${s}`}
                    onToggle={() => toggle(row, col)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p aria-live="polite" className="text-muted mt-auto pt-5 text-sm">
        1 codebase, {on} of {flags.flat().length} modules switched on.
      </p>
    </div>
  );
}

function Switch({
  on,
  label,
  onToggle,
}: {
  on: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        "inline-flex h-7 w-11 items-center rounded-full border p-0.5 align-middle transition-colors",
        on ? "border-foreground bg-foreground" : "border-muted bg-white"
      )}
    >
      <span
        className={cn(
          "size-5 rounded-full transition-transform",
          on ? "translate-x-4 bg-white" : "bg-muted translate-x-0"
        )}
      />
    </button>
  );
}
