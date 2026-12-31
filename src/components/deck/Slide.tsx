import { deckLength, type slides } from "./slides";

export function Slide({ slide }: { slide: (typeof slides)[number] }) {
  return (
    <div className="flex h-full flex-col bg-white p-8 md:p-14">
      <p className="text-3xl font-semibold tracking-tight md:text-5xl">
        {slide.title}
      </p>
      <ul className="text-muted mt-8 list-disc space-y-3 pl-6 text-lg md:mt-10 md:text-2xl">
        {slide.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className="text-muted mt-auto pt-8 text-right text-sm">
        {slide.page} of {deckLength}
      </p>
    </div>
  );
}
