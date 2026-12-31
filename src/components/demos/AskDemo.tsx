"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const sources = [
  "Support tickets",
  "Product telemetry",
  "Customer feedback",
  "CRM",
];

const questions = [
  {
    ask: "What are the top requests from customers over $1M ARR?",
    uses: ["Support tickets", "Customer feedback", "CRM"],
    unit: "accounts",
    rows: [
      ["Role-based access", "14"],
      ["Audit log export", "11"],
      ["Faster pipeline search", "9"],
    ],
  },
  {
    ask: "Which features did we ship that nobody uses?",
    uses: ["Product telemetry", "CRM"],
    unit: "active",
    rows: [
      ["Saved report templates", "2%"],
      ["Bulk tag editor", "3%"],
      ["Legacy dashboard", "5%"],
    ],
  },
  {
    ask: "What is driving support volume this month?",
    uses: ["Support tickets", "Product telemetry"],
    unit: "tickets",
    rows: [
      ["Login timeouts", "48"],
      ["Webhook retries", "31"],
      ["Permission errors", "22"],
    ],
  },
];

export function AskDemo() {
  const [active, setActive] = useState(0);
  const question = questions[active];

  return (
    <div className="flex h-full flex-col bg-white p-6 md:p-10">
      <p className="text-muted text-sm">Ask your product data anything:</p>
      <div className="mt-3 flex flex-col items-start gap-1 md:gap-2">
        {questions.map((q, i) => (
          <button
            key={q.ask}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={cn(
              "text-left text-lg leading-snug font-semibold tracking-tight transition-colors md:text-2xl",
              i === active
                ? "text-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            {q.ask}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="border-foreground mt-6 border-t pt-4 md:mt-8"
      >
        <table className="w-full text-left text-base md:text-lg">
          <caption className="sr-only">{question.ask}</caption>
          <tbody>
            {question.rows.map(([name, value]) => (
              <tr key={name} className="border-border border-b">
                <th scope="row" className="py-2.5 font-normal">
                  {name}
                </th>
                <td className="py-2.5 text-right whitespace-nowrap">
                  <span className="font-semibold tabular-nums">{value}</span>{" "}
                  <span className="text-muted text-sm">{question.unit}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-auto pt-5 text-sm">
        <span className="text-muted">Answered from </span>
        <ul className="mt-2 flex flex-wrap gap-2">
          {sources.map((s) => {
            const used = question.uses.includes(s);
            return (
              <li
                key={s}
                className={cn(
                  "rounded-md border px-2.5 py-1 transition-colors",
                  used
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted"
                )}
              >
                {s}
                {!used && <span className="sr-only"> (not used)</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
