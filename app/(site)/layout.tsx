import { SiteMotion } from "@/components/ui/SiteMotion";
import type { ReactNode } from "react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { LocaleSync } from "@/components/ui/LocaleSync";
import { WorkDialog } from "@/components/showroom/WorkDialog";

/**
 * Shell for the public site. `(site)` is a route group: the brackets keep it
 * out of the URL, so this wraps "/" without also wrapping "/admin".
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LocaleSync />
      <SiteMotion />
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <WorkDialog />
    </>
  );
}
