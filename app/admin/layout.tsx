import type { ReactNode } from "react";

/** The editor is a plain tool: no public navigation, no 3D, always Persian. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div data-locale="fa" dir="rtl" lang="fa" className="admin min-h-screen">
      {children}
    </div>
  );
}
