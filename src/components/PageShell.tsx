import { NavBar } from "@/components/NavBar";
import { SiteFooter } from "@/components/SiteFooter";

/** Shared chrome for every page: skip link, nav, main landmark, footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="bg-foreground text-background fixed top-3 left-4 z-[60] -translate-y-20 rounded-lg px-4 py-2 text-sm font-medium focus:translate-y-0"
      >
        Skip to content
      </a>
      <NavBar />
      <main id="main" className="bg-background min-h-screen">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
