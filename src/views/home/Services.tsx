
import Link from "next/link";
import { ServicesProps } from "./Index";
import { formatPrice } from "@/lib/utils";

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
                  {/* Image */}
                  <img
                    src={svc.coverImageUrl ?? ""}
                    alt={svc.name}
                    className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:blur-[3px]"
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/35" />

                  {/* Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <p className="mb-2 capitalize font-serif text-2xl font-light italic text-white md:text-3xl">
                      {svc.name}
                    </p>

                    <p className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/90">
                      From {formatPrice(svc.startingPrice)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex justify-center gap-4">
            <Link
              href="/services"
              className="border border-[#2C2825] px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-all duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8]"
            >
              View All Services
            </Link>

            <Link
              href="/booking"
              className="bg-[#2C2825] px-8 py-[14px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-opacity duration-200 hover:opacity-80"
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

