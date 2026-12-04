import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Navigation } from "@/components/Navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { breakData } from "@/breakdata";

export const metadata: Metadata = {
  title: "Page not found - Numo",
};

/** Any address the site does not have. It renders outside the `(site)` group,
 *  so it brings the same chrome itself: skip link, bar, footer, and in
 *  development the stress-test switch. The heading keeps to the letters GC
 *  Protage's demo cut has (no apostrophe, no digits). */
export default async function NotFound() {
  // In a production build `breakData` returns nothing and the switch is never imported.
  const { mode, routeLinks } = await breakData();
  const BreakToggle =
    process.env.NODE_ENV === "development"
      ? (await import("@/breakdata/BreakToggle")).BreakToggle
      : null;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation routeLinks={routeLinks} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <header className="bg-paper pt-[72px] md:pt-[84px]">
          <div className="shell header-y">
            <h1 className="text-display max-w-[8em] text-navy">Nothing at this address.</h1>
            <p className="text-lead measure mt-5 text-navy/70 md:mt-6">
              The link may be out of date, or the address has a typo.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <Button href="/" variant="primary" size="md">
                Home page
              </Button>
              <Button href="/setup" variant="secondary" size="md">
                Setup guide
              </Button>
            </div>
          </div>
        </header>
      </main>
      <SiteFooter />
      {BreakToggle && <BreakToggle mode={mode} />}
    </>
  );
}
