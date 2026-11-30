"use client";

import { services } from "@/data/services";
import Container from "@/src/components/shared/Container";
import Link from "next/link";
const ServicesPage = () => {
  return (
    <Container className="bg-[#F7F0E8]">
      {/* Page Header */}
      <div className="mx-auto pt-40 ">
        <p className="mb-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
          Services
        </p>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className=" text-5xl font-light italic leading-none text-[#2C2825] md:text-7xl lg:text-8xl">
            Experiences
            <br />
            crafted for you
          </h1>

          <p className="max-w-md font-['Outfit'] text-base font-light leading-relaxed text-[#4A4540]">
            Every session is thoughtfully tailored to tell your unique story —
            beautifully, authentically, and always with care.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mx-auto py-10 ">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {services.map((svc) => (
            <div key={svc.slug} className="group flex flex-col">
              {/* Image */}
              <div className="img-hover-zoom  rounded-t-xl aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
                <img
                  src={svc.image}
                  alt={svc.name}
                  className="h-full rounded-t-xl w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="flex flex-1 p-5 bg-[#E9DED1] flex-col">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className=" text-2xl font-light italic text-[#2C2825]">
                    {svc.name}
                  </h2>

                  <p className="shrink-0 text-right font-['Outfit'] text-sm font-medium text-[#7B6B52]">
                    {svc.priceLabel}
                  </p>
                </div>

                {/* <p className="mb-4 font-['Outfit'] text-sm italic text-[#9E9180]">
                  {svc.tagline}
                </p> */}

                <p className="mb-6 flex-1 font-['Outfit'] text-sm font-light leading-relaxed text-[#4A4540]">
                  {svc.description}
                </p>

                {/* Session Details */}
                <div className="mb-8 flex gap-6 border-y border-[#DDD4C5] py-5">
                  <div>
                    <p className="mb-1 font-['Outfit'] text-[10px] uppercase tracking-wider text-[#9E9180]">
                      Duration
                    </p>
                    <p className="font-['Outfit'] text-sm font-medium text-[#2C2825]">
                      {svc.duration}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 font-['Outfit'] text-[10px] uppercase tracking-wider text-[#9E9180]">
                      Edited Photos
                    </p>
                    <p className="font-['Outfit'] text-sm font-medium text-[#2C2825]">
                      {svc.editedPhotos}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="flex-1 border border-[#DDD4C5] px-5 py-3 text-center font-['Outfit'] text-xs font-medium uppercase tracking-widest text-[#2C2825] transition-all hover:opacity-70"
                  >
                    Details
                  </Link>

                  <Link
                    href={`/booking?service=${svc.slug}`}
                    className="flex-1 bg-[#2C2825] px-5 py-3 text-center font-['Outfit'] text-xs font-medium uppercase tracking-widest text-[#F7F0E8] transition-all hover:opacity-80"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default ServicesPage;