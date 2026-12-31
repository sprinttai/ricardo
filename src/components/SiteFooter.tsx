import Link from "next/link";

const links = [
  { href: "https://www.linkedin.com/in/rdr7", label: "LinkedIn" },
  { href: "https://github.com/sprinttai", label: "GitHub" },
  { href: "https://sprintt.ai", label: "Sprintt" },
];

export function SiteFooter() {
  return (
    <footer className="border-border border-t">
      <div className="text-muted mx-auto flex max-w-5xl flex-col justify-between gap-6 px-8 py-10 text-sm sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="hover:text-foreground transition-colors">
            Ricardo Ramirez
          </Link>
          , Freeport, FL
        </p>
        <ul className="flex gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
