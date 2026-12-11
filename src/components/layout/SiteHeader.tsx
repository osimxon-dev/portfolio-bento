import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { navLinks, profile } from "../../data/portfolio";
import { ThemeToggle } from "../ThemeToggle";
import { focusRing } from "../ui/button-styles";

const initials = profile.name
  .split(" ")
  .map((p) => p[0])
  .join("");

const navItem = ({ isActive }: { isActive: boolean }) =>
  `inline-flex h-8 items-center rounded-lg px-3 text-sm transition-colors duration-150 ease-out ${focusRing} ${
    isActive ? "bg-raised text-fg" : "text-fg-2 hover:text-fg"
  }`;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="relative mb-6">
      <div className="flex h-9 items-center justify-between gap-4">
        <Link to="/" onClick={close} className={`flex min-w-0 items-center gap-2.5 rounded-md font-display text-[15px] font-semibold text-fg ${focusRing}`}>
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-fg text-xs font-semibold text-page">{initials}</span>
          <span className="truncate">{profile.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} className={navItem}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-9 place-items-center rounded-[10px] border border-line bg-card text-fg-2 transition-colors duration-150 ease-out hover:border-line-strong hover:text-fg md:hidden ${focusRing}`}
          >
            {open ? <X className="size-4" strokeWidth={1.5} /> : <Menu className="size-4" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-12 z-40 rounded-[14px] border border-line bg-card p-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === "/"} onClick={close} className={(s) => `${navItem(s)} flex h-10 w-full`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
