
"use client";

import { formatDuration, formatPrice } from "@/lib/utils";
import { useStudioServices } from "@/src/api/features/services";
import Container from "@/src/components/shared/Container";
import Link from "next/link";

const ServicesPage = () => {
  const { data: services = [], isLoading } = useStudioServices();

  return (
    <Container className="min-h-screen bg-[#F7F0E8]">
      {/* Page Header */}
      <div className="mx-auto pt-40">
        <p className="mb-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
          Services
        </p>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-serif text-4xl font-normal leading-tight text-[#2C2825] md:text-7xl lg:text-8xl lg:leading-22">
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
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex animate-pulse flex-col">
                {/* Image Skeleton */}
                <div className="aspect-[4/5] rounded-t-xl bg-[#DDD4C5]" />

                {/* Info Skeleton */}
                <div className="flex flex-1 flex-col bg-[#E9DED1] p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="h-6 w-2/5 rounded bg-[#D8CABB]" />
                    <div className="h-4 w-1/4 rounded bg-[#D8CABB]" />
                  </div>

                  <div className="mb-2 h-3 w-full rounded bg-[#D8CABB]" />
                  <div className="mb-2 h-3 w-full rounded bg-[#D8CABB]" />
                  <div className="mb-6 h-3 w-3/4 rounded bg-[#D8CABB]" />

                  {/* Session Details */}
                  <div className="mb-8 flex gap-6 border-y border-[#DDD4C5] py-5">
                    <div className="space-y-2">
                      <div className="h-3 w-16 rounded bg-[#D8CABB]" />
                      <div className="h-4 w-20 rounded bg-[#D8CABB]" />
                    </div>

                    <div className="space-y-2">
                      <div className="h-3 w-20 rounded bg-[#D8CABB]" />
                      <div className="h-4 w-16 rounded bg-[#D8CABB]" />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <div className="h-11 flex-1 rounded bg-[#D8CABB]" />
                    <div className="h-11 flex-1 rounded bg-[#D8CABB]" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            services.map((svc) => (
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
                    <h2 className="text-xl font-medium capitalize text-[#2C2825]">
                      {svc.name}
                    </h2>

                    <p className="shrink-0 text-right font-['Outfit'] text-sm font-medium text-[#7B6B52]">
                      {formatPrice(svc.startingPrice)}
                    </p>
                  </div>

                  <p className="mb-6 flex-1 font-['Outfit'] text-sm font-light leading-relaxed text-[#4A4540]">
                    {svc.description?.slice(0, 225)}...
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
            ))
          )}
        </div>
      </div>
    </Container>
  );
};

export default ServicesPage;
