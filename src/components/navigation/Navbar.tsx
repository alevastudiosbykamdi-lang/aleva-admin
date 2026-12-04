"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Container from "../shared/Container";
import UserPop from "../shared/UserPop";
import { useAuth } from "@/src/providers/query-provider";

const links = [
  { to: "/portfolio", label: "Portfolio" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated: authenticated } = useAuth();

  const pathname = usePathname();
  const isHome = pathname === "/";

  const isActive = (to: string) =>
    pathname === to || pathname.startsWith(`${to}/`);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll + close on Escape while the drawer is open
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    // If the screen grows into desktop size, close the drawer
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent
            ? "bg-transparent border-b-0 backdrop-blur-0"
            : "bg-[#F7F0E8]/95 backdrop-blur-xl border-b border-[#DDD4C5]"
        }`}
      >
        <Container className="h-[68px] flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={`font-serif text-[1.1rem] font-normal uppercase tracking-[0.18em] transition-opacity hover:opacity-70 ${
              transparent ? "text-white" : "text-[#2C2825]"
            }`}
          >
            Aleva
          </Link>

          {/* Desktop Navigation (lg and up) */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {links.map((l) => {
              const active = isActive(l.to);
              return (
                <Link
                  key={l.to}
                  href={l.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative font-sans text-xs font-medium uppercase tracking-[0.14em] transition-opacity
                    after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-current after:transition-all after:duration-300
                    ${active ? "after:w-full" : "after:w-0 hover:opacity-50"}
                    ${
                      transparent
                        ? active
                          ? "text-white"
                          : "text-white/85"
                        : active
                          ? "text-[#B89562]"
                          : "text-[#2C2825]"
                    }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <UserPop scrolled={scrolled} />
            {authenticated && (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-3 rounded-full bg-[#B89562] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-md shadow-[#B89562]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A17C4D] hover:shadow-lg hover:shadow-[#B89562]/30"
              >
                Dashboard
                <span className="text-base leading-none">↗</span>
              </Link>
            )}
          </div>

          {/* Mobile + tablet: user pop + hamburger */}
          <div className="flex items-center gap-4 lg:hidden">
            <UserPop scrolled={scrolled} />

            <button
              onClick={() => setMenuOpen(true)}
              className="flex w-6 flex-col gap-[5px] py-1"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`block h-px ${
                    transparent ? "bg-white" : "bg-[#2C2825]"
                  }`}
                />
              ))}
            </button>
          </div>
        </Container>
      </header>

      {/* Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[55] bg-black/30 backdrop-blur-[2px] transition-opacity duration-500 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Side drawer */}
      <aside
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed right-0 top-0 z-[60] flex h-full w-[78%] max-w-[22rem] flex-col border-l border-[#DDD4C5]/60 bg-[#F7F0E8]/85 shadow-2xl backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen ? "translate-x-0" : "invisible translate-x-full"
        }`}
        style={{ transitionProperty: "transform, visibility" }}
      >
        {/* Drawer header */}
        <div className="flex h-[68px] items-center justify-between px-6">
          <span className="font-serif text-[1rem] uppercase tracking-[0.18em] text-[#2C2825]">
            Aleva
          </span>

          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="relative h-6 w-6"
          >
            <span className="absolute left-0 top-1/2 block h-px w-full rotate-45 bg-[#2C2825]" />
            <span className="absolute left-0 top-1/2 block h-px w-full -rotate-45 bg-[#2C2825]" />
          </button>
        </div>

        {/* Links */}
        <nav className="flex flex-1 flex-col overflow-y-auto px-6 pt-4">
          {links.map((l, i) => {
            const active = isActive(l.to);
            return (
              <Link
                key={l.to}
                href={l.to}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${150 + i * 60}ms` : "0ms" }}
                className={`flex items-center justify-between border-b border-[#2C2825]/10 py-4 font-serif text-[1.4rem] font-light italic transition-all duration-500 ${
                  menuOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                } ${active ? "text-[#B89562]" : "text-[#2C2825]"}`}
              >
                {l.label}
                {active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B89562]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer: dashboard shortcut */}
        {authenticated && (
          <div className="px-6 pb-8 pt-4">
            <Link
              href="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-[#B89562] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-md shadow-[#B89562]/20 transition-colors hover:bg-[#A17C4D]"
            >
              Dashboard
              <span className="text-base leading-none">↗</span>
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default Navbar;