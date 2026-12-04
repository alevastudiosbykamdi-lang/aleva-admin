
"use client";

import { formatDuration, formatPrice } from "@/lib/utils";
import { useStudioServices } from "@/src/api/features/services";
import Container from "@/src/components/shared/Container";
import Link from "next/link";

const ServicesPage = () => {
  const { data: services = [] } = useStudioServices();


  return (
    <Container className="bg-[#F7F0E8] min-h-screen">
      {/* Page Header */}
      <div className="mx-auto pt-40">
        <p className="mb-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
          Services
        </p>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="text-7xl! font-normal  font-serif leading-22 text-[#2C2825] md:text-7xl lg:text-8xl">
            Experiences
            <br />
            crafted for you
          </h1>

          <p className="max-w-md font-['Outfit'] text-sm font-light leading-relaxed text-[#4A4540]">
            Every session is thoughtfully tailored to tell your unique story —
            beautifully, authentically, and always with care.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mx-auto py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {services.map((svc) => (
            <div key={svc.slug} className="group flex flex-col">
              {/* Image */}
              <div className="img-hover-zoom aspect-[4/5] overflow-hidden rounded-t-xl bg-[#DDD4C5]">
                <img
                  src={svc.coverImageUrl ?? ""}
                  alt={svc.name}
                  className="h-full w-full rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col bg-[#E9DED1] p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-xl  font-medium capitalize text-[#2C2825]">
                    {svc.name}
                  </h2>

                  <p className="shrink-0 text-right font-['Outfit'] text-sm font-medium text-[#7B6B52]">
                    {formatPrice(svc.startingPrice)}
                  </p>
                </div>

                <p className="mb-6 flex-1 font-['Outfit'] text-sm font-light leading-relaxed text-[#4A4540]">
                  {svc.description?.slice(0,225)}...
                </p>

                {/* Session Details */}
                <div className="mb-8 flex gap-6 border-y border-[#DDD4C5] py-5">
                  <div>
                    <p className="mb-1 font-['Outfit'] text-[10px] uppercase tracking-wider text-[#9E9180]">
                      Duration
                    </p>
                    <p className="font-['Outfit'] text-sm font-medium text-[#2C2825]">
                      {formatDuration(svc.durationMinutes)}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 font-['Outfit'] text-[10px] uppercase tracking-wider text-[#9E9180]">
                      Edited Photos
                    </p>
                    <p className="font-['Outfit'] text-sm font-medium text-[#2C2825]">
                      {svc.estimatedPhotoCount ?? "Not specified"}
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
