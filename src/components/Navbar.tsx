import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import HeaderSearch from "./HeaderSearch";

const links = [
  { label: "Home", href: "#home" },
  { label: "Legacy", href: "#legacy" },
  { label: "Specials", href: "#specials" },
  { label: "Order Online", href: "#order" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const clickLockRef = useRef(false);
  const clickTimeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: track which section is currently in view and highlight the
  // matching nav link. A short click-lock avoids the highlight briefly
  // jumping to an in-between section during a smooth-scroll navigation.
  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickLockRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        // Bias toward the section occupying the middle of the viewport,
        // so the highlight changes right as a section takes over the view.
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setOpen(false);
    // Briefly lock the highlight to the clicked link while the smooth
    // scroll is in flight, so the observer doesn't fight the click.
    clickLockRef.current = true;
    window.clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = window.setTimeout(() => {
      clickLockRef.current = false;
    }, 900);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-maroon-dark/95 shadow-lg backdrop-blur-sm"
          : "bg-maroon-dark/40 backdrop-blur-[2px]"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${
          scrolled ? "py-2" : "py-4"
        }`}
        aria-label="Primary"
      >
        <a
          href="#home"
          onClick={() => handleNavClick("#home")}
          className="font-display leading-none text-cream"
        >
          <span className="block text-lg font-semibold tracking-wide sm:text-xl">
            RADHA
          </span>
          <span className="block text-[10px] tracking-[0.3em] text-gold sm:text-xs">
            SWEETS &amp; BAKERY
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 block px-3 py-2 font-body text-sm transition-colors ${
                    isActive ? "text-gold" : "text-cream/90 hover:text-gold"
                  }`}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-1.5 bottom-0.5 h-[2px] rounded-full bg-gold"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={searchOpen ? "Close search" : "Search menu"}
          aria-expanded={searchOpen}
          onClick={() => { setSearchOpen((v) => !v); setOpen(false); }}
          className="rounded-full p-2 text-cream transition-colors hover:text-gold"
        >
          {searchOpen ? <X size={20} /> : <Search size={20} />}
        </button>

        <a
          href="#location"
          onClick={() => handleNavClick("#location")}
          className="hidden rounded-full border border-saffron px-5 py-2 font-body text-sm font-medium text-saffron transition-colors hover:bg-saffron hover:text-maroon-dark md:inline-block"
        >
          Visit Us
        </a>

        <button
          type="button"
          className="text-cream md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => { setOpen((v) => !v); setSearchOpen(false); }}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        </div>
      </nav>

      <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden bg-maroon-dark md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pb-5 pt-2">
              {links.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      aria-current={isActive ? "true" : undefined}
                      className={`block rounded-md py-2 pl-3 font-body transition-colors ${
                        isActive
                          ? "border-l-2 border-gold bg-gold/10 text-gold"
                          : "border-l-2 border-transparent text-cream/90 hover:text-gold"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="#location"
                  onClick={() => handleNavClick("#location")}
                  className="block rounded-full border border-saffron px-5 py-2 text-center font-body text-sm font-medium text-saffron"
                >
                  Visit Us
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
