"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const rows = ["Uploads", "Notify", "Roles", "Audit"];

export function SheetStage() {
  return (
    <>
      <Lead>It starts as one word in a spreadsheet.</Lead>
      <table className="w-full max-w-md border-collapse text-left text-sm">
        <thead>
          <tr className="text-muted">
            <th className="border px-3 py-2 font-normal">Row</th>
            <th className="border px-3 py-2 font-normal">Requirement</th>
            <th className="border px-3 py-2 font-normal">Notes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r}
              className={cn(
                r === "Notify" ? "bg-surface font-semibold" : "text-muted"
              )}
            >
              <td className="border px-3 py-2">{412 + i}</td>
              <td className="border px-3 py-2">{r}</td>
              <td className="border px-3 py-2" />
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export function RequirementStage() {
  return (
    <>
      <Lead>AI drafts the requirement. A person approves it.</Lead>
      <div className="max-w-xl space-y-4 text-base leading-relaxed">
        <p className="font-medium">
          Tell applicants when their status changes, by text or email, so they
          stop calling the office to ask.
        </p>
        <ul className="text-muted list-disc space-y-1.5 pl-5">
          <li>The applicant picks text, email or neither.</li>
          <li>The message goes out within five minutes.</li>
          <li>It never includes personal details.</li>
        </ul>
      </div>
    </>
  );
}

export function PrototypeStage() {
  const [on, setOn] = useState(false);
  return (
    <>
      <Lead>A prototype people can press, not a picture of one.</Lead>
      <div className="grid max-w-xl gap-4 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-4 rounded-xl border p-5">
          <span id="notify-label" className="text-sm font-medium">
            Text me when my status changes
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby="notify-label"
            onClick={() => setOn(!on)}
            className={cn(
              "h-7 w-12 shrink-0 rounded-full p-1 transition-colors",
              on ? "bg-foreground" : "bg-muted/50"
            )}
          >
            <span
              className={cn(
                "block size-5 rounded-full bg-white transition-transform",
                on && "translate-x-5"
              )}
            />
          </button>
        </div>
        <p
          className={cn(
            "bg-surface rounded-xl rounded-bl-none p-5 text-sm leading-relaxed transition-opacity duration-300",
            on ? "opacity-100" : "text-muted opacity-60"
          )}
        >
          {on
            ? "Your application moved to In review. Sign in to see the details."
            : "Turn it on to see the message."}
        </p>
      </div>
    </>
  );
}

const checks = [
  "Given an applicant who asked for texts",
  "When their status changes to In review",
  "Then a text is sent within five minutes",
  "And it contains no personal details",
];

export function TestStage() {
  return (
    <>
      <Lead>The approval rules become the test.</Lead>
      <ul className="max-w-xl space-y-3 text-base">
        {checks.map((c, i) => (
          <li key={c} className="flex items-baseline justify-between gap-6">
            <span>{c}</span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 + i * 0.3, duration: 0.2 }}
              className="shrink-0 text-sm font-semibold"
            >
              Pass
            </motion.span>
          </li>
        ))}
      </ul>
    </>
  );
}

export function GuideStage() {
  return (
    <>
      <Lead>The training guide updates itself.</Lead>
      <div className="max-w-xl rounded-xl border p-6">
        <p className="font-semibold">Status messages for applicants</p>
        <p className="text-muted mt-2 leading-relaxed">
          Applicants can now choose to get a text or an email when their status
          changes. You don&apos;t need to do anything. If someone calls to ask,
          show them the switch under Settings.
        </p>
      </div>
    </>
  );
}

function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 text-2xl leading-tight font-semibold tracking-tight md:text-3xl">
      {children}
    </p>
  );
}
