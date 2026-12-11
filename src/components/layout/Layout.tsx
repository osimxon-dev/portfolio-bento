import { motion } from "framer-motion";
import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";
import { navLinks, profile, projects } from "../../data/portfolio";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Shell for every route: header, page content with one short fade, footer. */
export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const project = projects.find((p) => pathname === `/projects/${p.id}`);
    const page = navLinks.find((l) => l.to !== "/" && pathname.startsWith(l.to));
    const label = project?.title ?? page?.label;
    document.title = label ? `${label} — ${profile.name}` : `${profile.name} — Full-stack developer`;
  }, [pathname]);

  return (
    <div className="min-h-dvh overflow-x-clip bg-page font-sans text-fg antialiased transition-colors duration-150">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8">
        <SiteHeader />
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
        <SiteFooter />
      </div>
      <ScrollRestoration />
    </div>
  );
}
