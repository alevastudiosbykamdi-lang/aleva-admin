"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Container from "../shared/Container";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);

    window.addEventListener("scroll", handler);

    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const transparent = isHome && !scrolled;

  const links = [
    { to: "/portfolio", label: "Portfolio" },
    { to: "/services", label: "Services" },
    { to: "/booking", label: "Book" },
    { to: "/about", label: "About" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent
            ? "bg-transparent border-b-0 backdrop-blur-0"
            : "bg-[#F7F0E8]/95 backdrop-blur-xl border-b border-[#DDD4C5]"
        }`}
      >
        <Container className=" h-[68px] flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={`font-serif text-[1.1rem] font-normal uppercase tracking-[0.18em] transition-opacity hover:opacity-70 ${
              transparent ? "text-white" : "text-[#2C2825]"
            }`}
          >
            Aleva
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.to}
                href={l.to}
                className={`font-sans text-xs font-medium uppercase tracking-[0.14em] transition-opacity hover:opacity-50 ${
                  transparent
                    ? "text-white/85"
                    : "text-[#2C2825]"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] w-6 py-1"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-px transition-all duration-300 origin-center ${
                transparent ? "bg-white" : "bg-[#2C2825]"
              } ${
                menuOpen
                  ? "rotate-45 translate-y-[6px]"
                  : ""
              }`}
            />

            <span
              className={`block h-px transition-all duration-300 ${
                transparent ? "bg-white" : "bg-[#2C2825]"
              } ${menuOpen ? "opacity-0" : "opacity-100"}`}
            />

            <span
              className={`block h-px transition-all duration-300 origin-center ${
                transparent ? "bg-white" : "bg-[#2C2825]"
              } ${
                menuOpen
                  ? "-rotate-45 -translate-y-[6px]"
                  : ""
              }`}
            />
          </button>
        </Container>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-10 bg-[#F7F0E8]">
          {links.map((l) => (
            <Link
              key={l.to}
              href={l.to}
              className="font-serif text-[2.5rem] font-light italic text-[#2C2825] transition-opacity hover:opacity-50"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export default Navbar