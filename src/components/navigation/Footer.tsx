import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2C2825] text-[#EDE3D6]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="mb-20 grid grid-cols-1 gap-16 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="mb-4 font-serif text-2xl font-light uppercase tracking-[0.18em] text-[#F7F0E8]">
              Aleva
            </p>

            <p className="font-serif text-[0.9rem] italic leading-[1.6] text-[#9E9180]">
              Capturing life's most beautiful moments with warmth and intention.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="mb-6 font-sans text-xs uppercase tracking-widest text-[#9E9180]">
              Navigate
            </p>

            <div className="flex flex-col gap-4">
              {[
                { href: "/", label: "Home" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/services", label: "Services" },
                { href: "/booking", label: "Book a Session" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm text-[#EDE3D6] transition-opacity hover:opacity-60"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="mb-6 font-sans text-xs uppercase tracking-widest text-[#9E9180]">
              Services
            </p>

            <div className="flex flex-col gap-4">
              {[
                "Portraits",
                "Weddings",
                "Couples",
                "Birthday",
                "Maternity",
                "Events",
              ].map((service) => (
                <Link
                  key={service}
                  href={`/services/${service.toLowerCase()}`}
                  className="font-sans text-sm text-[#EDE3D6] transition-opacity hover:opacity-60"
                >
                  {service}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="mb-6 font-sans text-xs uppercase tracking-widest text-[#9E9180]">
              Connect
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@alevaphoto.co"
                className="font-sans text-sm text-[#EDE3D6] transition-opacity hover:opacity-60"
              >
                hello@alevaphoto.co
              </a>

              {["Instagram", "Facebook", "Pinterest", "TikTok"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="font-sans text-sm text-[#EDE3D6] transition-opacity hover:opacity-60"
                  >
                    {social}
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(221,212,197,0.15)] pt-8 md:flex-row md:items-center">
          <p className="font-sans text-xs text-[#9E9180]">
            © 2026 Aleva Photography. All rights reserved.
          </p>

          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-sans text-xs text-[#9E9180] transition-opacity hover:opacity-60"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
