import Link from "next/link";
import { ServicesProps } from "./Index";
import { formatPrice } from "@/lib/utils";
import Container from "@/src/components/shared/Container";

const Services = ({ services }: ServicesProps) => {
  return (
    <div>
      <section className="bg-[#EDE3D6] py-20 md:py-28">
        <div>
          <div className="mb-14 text-center">
            <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
              What I Do
            </p>

            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light italic text-[black]">
              Every kind of beautiful
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {services?.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group relative block overflow-hidden"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#DDD4C5]">
                  {/* Image: zoom + blur only where hover exists */}
                  <img
                    src={svc.coverImageUrl ?? ""}
                    alt={svc.name}
                    className="h-full w-full object-cover transition-all duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.04] [@media(hover:hover)]:group-hover:blur-[3px] [@media(hover:hover)]:group-focus-visible:scale-[1.04] [@media(hover:hover)]:group-focus-visible:blur-[3px]"
                  />

                  {/* Touch devices: soft bottom gradient so text is always readable */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent [@media(hover:hover)]:hidden" />

                  {/* Hover devices: dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 transition-all duration-500 [@media(hover:hover)]:group-hover:bg-black/35 [@media(hover:hover)]:group-focus-visible:bg-black/35" />

                  {/* Text */}
                  <div
                    className="
                      absolute inset-0 flex flex-col items-center justify-end px-3 pb-5 text-center
                      opacity-100 transition-all duration-500
                      [@media(hover:hover)]:justify-center [@media(hover:hover)]:px-4 [@media(hover:hover)]:pb-0
                      [@media(hover:hover)]:opacity-0
                      [@media(hover:hover)]:group-hover:opacity-100
                      [@media(hover:hover)]:group-focus-visible:opacity-100
                    "
                  >
                    <p className="mb-1.5 font-serif text-xl font-light capitalize italic text-white drop-shadow-sm md:mb-2 md:text-3xl">
{svc.name.length > 8 ? `${svc.name.slice(0, 9)}..` : svc.name}                    </p>

                    <p className="font-sans text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/90 md:text-[0.65rem]">
                      From {formatPrice(svc.startingPrice)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Container className="mt-14 lg:flex-row flex flex-col  justify-center gap-4">
            <Link
              href="/services"
              className="border border-[#2C2825] text-center px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-all duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8]"
            >
              View All Services
            </Link>

            <Link
              href="/booking"
              className="bg-[#2C2825] text-center px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-opacity duration-200 hover:opacity-80"
            >
              Book Now
            </Link>
          </Container>
        </div>
      </section>
    </div>
  );
};

export default Services;