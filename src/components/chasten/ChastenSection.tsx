import { Phones } from "./Phones";

const facts = [
  { value: "~1,000", label: "downloads since September 2026" },
  { value: "5.0", label: "on the App Store, from 13 ratings" },
  { value: "109,000", label: "pages in its free web reader" },
  {
    value: "~4,000",
    label: "web visitors from Google, Facebook and Instagram",
  },
];

const links = [
  { href: "https://apps.apple.com/app/id6794110404", label: "App Store" },
  {
    href: "https://play.google.com/store/apps/details?id=ai.chasten.app",
    label: "Google Play",
  },
  { href: "https://chasten.ai", label: "chasten.ai" },
];

/** My own app, in one screen. */
export function ChastenSection() {
  return (
    <section
      id="chasten"
      data-nav="dark"
      className="bg-foreground text-background overflow-hidden"
    >
      <div className="mx-auto grid max-w-5xl gap-14 px-8 py-24 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 className="text-4xl leading-none font-semibold tracking-tighter md:text-6xl">
            I also built Chasten
          </h2>
          <p className="mt-5 max-w-md text-lg leading-snug text-white/75">
            A Bible app that is free to read, with no ads. The product, the
            design and the build are mine, on iPhone, Android and the web.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="mt-2 max-w-48 text-sm leading-snug text-white/75">
                  {f.label}
                </dt>
                <dd className="order-first text-3xl leading-none font-semibold tracking-tighter md:text-4xl">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 text-sm font-medium underline underline-offset-4 hover:decoration-2"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Phones />
      </div>
    </section>
  );
}
