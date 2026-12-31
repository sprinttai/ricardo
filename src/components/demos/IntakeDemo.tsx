"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Step {
  question: string;
  help: string;
  options: { label: string; fills: Record<string, string> }[];
}

const steps: Step[] = [
  {
    question: "Who is this application for?",
    help: "You can apply for yourself or for someone you help.",
    options: [
      {
        label: "Me",
        fills: {
          Applicant: "Self",
          Relationship: "None needed",
          "Consent form": "Not required",
        },
      },
      {
        label: "Someone I help care for",
        fills: {
          Applicant: "Another person",
          Relationship: "Caregiver",
          "Consent form": "Added",
        },
      },
    ],
  },
  {
    question: "What would help the most right now?",
    help: "Pick the closest one. You can add more later.",
    options: [
      {
        label: "Getting around",
        fills: {
          Program: "Mobility",
          Assessment: "In-home visit",
          Accommodation: "Step-free",
        },
      },
      {
        label: "Seeing or hearing",
        fills: {
          Program: "Sensory",
          Assessment: "Clinic visit",
          Accommodation: "Captions",
        },
      },
      {
        label: "Everyday tasks at home",
        fills: {
          Program: "Home support",
          Assessment: "In-home visit",
          Accommodation: "Extra time",
        },
      },
    ],
  },
  {
    question: "How should we stay in touch?",
    help: "We will use this for reminders and updates.",
    options: [
      {
        label: "Phone call",
        fills: {
          Contact: "Phone",
          Reminders: "Day before",
          Notices: "Read aloud",
        },
      },
      {
        label: "Text message",
        fills: {
          Contact: "Text",
          Reminders: "Day before",
          Notices: "Plain language",
        },
      },
      {
        label: "Mail",
        fills: {
          Contact: "Mail",
          Reminders: "Week before",
          Notices: "Large print",
        },
      },
    ],
  },
];

const fields = steps.flatMap((s) => Object.keys(s.options[0].fills));

export function IntakeDemo() {
  const [answers, setAnswers] = useState<number[]>([]);
  const step = steps[answers.length];
  const filled: Record<string, string> = Object.assign(
    {},
    ...answers.map((a, i) => steps[i].options[a].fills)
  );
  const count = Object.keys(filled).length;

  return (
    <div className="grid h-full grid-rows-[1fr_auto] bg-white md:grid-cols-[1fr_16rem] md:grid-rows-1">
      <div className="flex flex-col p-6 md:p-10">
        <div aria-live="polite">
          <p className="text-2xl font-semibold tracking-tight md:text-3xl">
            {step ? step.question : "That is everything we need."}
          </p>
          <p className="text-muted mt-3 text-base">
            {step
              ? step.help
              : "Three answers filled nine fields. Nothing was asked twice."}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 md:mt-8">
          {step?.options.map((o, i) => (
            <button
              key={o.label}
              type="button"
              onClick={() => setAnswers([...answers, i])}
              className="border-foreground hover:bg-foreground hover:text-background w-full max-w-sm rounded-lg border px-5 py-3 text-left text-base font-medium transition-colors"
            >
              {o.label}
            </button>
          ))}
        </div>

        {answers.length > 0 && (
          <button
            type="button"
            onClick={() => setAnswers(step ? answers.slice(0, -1) : [])}
            className="text-muted hover:text-foreground mt-auto self-start pt-6 text-sm underline underline-offset-4"
          >
            {step ? "Go back" : "Start over"}
          </button>
        )}
      </div>

      <div className="border-border bg-surface border-t p-6 md:border-t-0 md:border-l md:p-8">
        <p className="text-sm font-medium">
          {count} of {fields.length} form fields done
        </p>
        <dl className="mt-5 hidden space-y-3 text-sm md:block">
          {fields.map((f) => (
            <div key={f} className="flex items-baseline justify-between gap-3">
              <dt className={cn(filled[f] ? "text-foreground" : "text-muted")}>
                {f}
              </dt>
              <dd
                className={cn(
                  "text-right font-medium",
                  !filled[f] && "bg-border h-px flex-1"
                )}
              >
                {filled[f] ?? <span className="sr-only">Empty</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
