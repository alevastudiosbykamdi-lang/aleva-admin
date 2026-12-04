"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  CalendarDays,
  Images,
  GalleryVertical,
  UserRound,
  ArrowLeft,
} from "lucide-react";

const navigation = [
  {
    href: "/dashboard",
    label: "My overview",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/bookings",
    label: "My bookings",
    icon: CalendarDays,
  },
  {
    href: "/dashboard/selections",
    label: "My photo selections",
    icon: Images,
  },
  {
    href: "/dashboard/edits",
    label: "My final galleries",
    icon: GalleryVertical,
  },
  {
    href: "/dashboard/profile",
    label: "My profile",
    icon: UserRound,
  },
];

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#f7f0e8] text-[#2c2825]">
      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setMenuOpen(true)}
        className="fixed left-5 top-5 z-30 border border-[#d8cdbd] bg-[#fffaf3] p-3 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Mobile backdrop */}
      {menuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col bg-[#2c2825] p-6 text-white transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-start justify-between">
          <div>
            <Link
              href="/"
              className="font-serif text-xl tracking-[0.18em]"
            >
              ALEVA
            </Link>

            <p className="mt-1 text-[8px] uppercase tracking-[0.24em] text-white/40">
              Client dashboard
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="text-white/60 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
 <Link
            href="/"
            className="mt-4 inline-block flex gap-1 items-center font-bold text-[10px] uppercase tracking-wider text-[#c89f72]"
          >
        <span className="flex items-center gap-1">   <ArrowLeft size={12}/> Return to website</span>
          </Link>
        {/* Navigation */}
        <nav className="mt-12 space-y-2">
          {navigation.map(({ href, label, icon: Icon }) => {
            const isActive =
              pathname === href ||
              (href !== "/dashboard" && pathname.startsWith(`${href}/`));

            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 border px-4 py-3 text-xs transition ${
                  isActive
                    ? "border-[#c89f72]/35 bg-[#c89f72]/15 text-white"
                    : "border-transparent text-white/55 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Client account */}
        <div className="mt-auto border-t border-white/10 pt-5">
          <p className="text-xs">Client account</p>
          <p className="mt-1 text-[9px] text-white/40">
            Manage your Aleva experience
          </p>

         
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen px-5 pb-16 pt-24 md:px-10 lg:ml-[270px] lg:px-12 lg:pt-12">
        {children}
      </main>
    </div>
  );
}