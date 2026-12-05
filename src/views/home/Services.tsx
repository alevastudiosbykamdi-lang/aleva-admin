"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ServicesProps } from "./Index";
import { formatPrice } from "@/lib/utils";
import Container from "@/src/components/shared/Container";
import { useMakeupServices } from "@/src/api/features/makeup";
import type { MakeupService } from "@/src/api/features/makeup";
import type { StudioService } from "@/src/api/features/services";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const tabs = [
  { label: "Photography", value: "photography" },
  { label: "Makeup", value: "makeup" },
  { label: "Videography", value: "videography" },
  { label: "Rentals", value: "rentals" },
];

/* Shared card used by both photography and makeup */
const ServiceCard = ({
  name,
  image,
  price,
  onClick,
}: {
  name: string;
  image: string | null | undefined;
  price: number | null;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-haspopup="dialog"
    aria-label={`View ${name} details`}
    className="group relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#B89562]"
  >
    <span className="relative block aspect-[3/4] overflow-hidden bg-[#DDD4C5]">
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-all duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.04] [@media(hover:hover)]:group-hover:blur-[3px] [@media(hover:hover)]:group-focus-visible:scale-[1.04] [@media(hover:hover)]:group-focus-visible:blur-[3px]"
        />
      )}

      {/* Touch: soft gradient so text is always readable */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent [@media(hover:hover)]:hidden" />

      {/* Hover devices: dark overlay */}
      <span className="absolute inset-0 bg-black/0 transition-colors duration-500 [@media(hover:hover)]:group-hover:bg-black/35 [@media(hover:hover)]:group-focus-visible:bg-black/35" />

      <span className="absolute inset-0 flex flex-col items-center justify-end px-3 pb-5 text-center transition-opacity duration-500 [@media(hover:hover)]:justify-center [@media(hover:hover)]:px-4 [@media(hover:hover)]:pb-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
        <span className="mb-1.5 line-clamp-2 font-serif text-xl font-light capitalize italic leading-tight text-white drop-shadow-sm md:mb-2 md:text-3xl">
          {name}
        </span>
{/* 
        {price !== null && price !== undefined && (
          <span className="font-sans text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/90 md:text-[0.65rem]">
            From {formatPrice(price)}
          </span>
        )} */}

        <span className=" inline-flex cursor-pointer items-center gap-1 border-b border-white/50 pb-0.5 font-sans text-[0.55rem] font-medium uppercase tracking-[0.2em] text-white/80">
          View details
        </span>
      </span>
    </span>
  </button>
);

const Services = ({ services }: ServicesProps) => {
  const [selected, setSelected] = useState<StudioService | null>(null);
  const [selectedMakeup, setSelectedMakeup] = useState<MakeupService | null>(
    null
  );

  const { data, isLoading: makeupLoading } = useMakeupServices();

  const makeupServices = useMemo(
    () =>
      (data ?? [])
        .filter((m) => m.isActive)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    [data]
  );

  const modalOpen = Boolean(selected || selectedMakeup);

  const closeAll = () => {
    setSelected(null);
    setSelectedMakeup(null);
  };

  // Close on Escape + lock page scroll while a modal is open
  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  const details = selected
    ? ([
        selected.startingPrice != null && {
          label: "Starting from",
          value: formatPrice(selected.startingPrice),
        },
        selected.durationMinutes != null && {
          label: "Duration",
          value: `${selected.durationMinutes} minutes`,
        },
        selected.estimatedPhotoCount != null && {
          label: "Estimated photos",
          value: `${selected.estimatedPhotoCount}`,
        },
      ].filter(Boolean) as { label: string; value: string }[])
    : [];

  const makeupDetails = selectedMakeup
    ? ([
        selectedMakeup.startingPrice != null && {
          label: "Starting from",
          value: formatPrice(selectedMakeup.startingPrice),
        },
        selectedMakeup.durationMinutes != null && {
          label: "Duration",
          value: `${selectedMakeup.durationMinutes} minutes`,
        },
      ].filter(Boolean) as { label: string; value: string }[])
    : [];

  return (
    <section className="bg-[#EDE3D6] py-20 md:py-28">
      <style>{`
        @keyframes svc-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes svc-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .svc-fade { animation: svc-fade .35s ease both; }
        .svc-rise { animation: svc-rise .4s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .svc-fade, .svc-rise { animation: none; }
        }
      `}</style>

      <div>
        {/* Heading */}
        <div className="mb-4 px-4 text-center ">
       
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light italic text-[#2C2825]">
            Services we offer
          </h2>
        </div>

     <Tabs defaultValue="photography" className="w-full">
  {/* Tabs */}
  <div className="mb-8 px-4">
    <div className="mx-auto w-fit max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <TabsList className="inline-flex h-auto w-max gap-7 rounded-none border-b border-[#2C2825]/15 bg-transparent p-0 sm:gap-12">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
className="relative shrink-0 whitespace-nowrap !border-0 !bg-transparent !shadow-none px-0 pb-4 pt-2 font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#7B6B52] transition-colors duration-300 hover:text-[#2C2825] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89562] focus-visible:ring-0 data-[state=active]:!bg-transparent data-[state=active]:!shadow-none data-[state=active]:text-[#2C2825] after:absolute after:-bottom-px after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#2C2825] after:transition-transform after:duration-300 data-[state=active]:after:scale-x-100 sm:text-[0.7rem]"          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  </div>

  {/* Photography */}
  <TabsContent value="photography" className="svc-fade mt-0">
    <div className="grid grid-cols-2 md:grid-cols-3">
      {services?.map((svc) => (
        <ServiceCard
          key={svc.slug}
          name={svc.name}
          image={svc.coverImageUrl}
          price={svc.startingPrice}
          onClick={() => setSelected(svc)}
        />
      ))}
    </div>
  </TabsContent>

  {/* Makeup: same grid as photography */}
  <TabsContent value="makeup" className="svc-fade mt-0">
    {makeupLoading ? (
      <div className="grid grid-cols-2 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse bg-[#DDD4C5]"
          />
        ))}
      </div>
    ) : makeupServices.length === 0 ? (
      <ComingSoon title="Makeup" />
    ) : (
      <div className="grid grid-cols-2 md:grid-cols-3">
        {makeupServices.map((svc) => (
          <ServiceCard
            key={svc.id}
            name={svc.name}
            image={svc.images[0]}
            price={svc.startingPrice}
            onClick={() => setSelectedMakeup(svc)}
          />
        ))}
      </div>
    )}
  </TabsContent>

  {/* Videography */}
  <TabsContent value="videography" className="svc-fade mt-0">
    <ComingSoon title="Videography" />
  </TabsContent>

  {/* Rentals */}
  <TabsContent value="rentals" className="svc-fade mt-0">
    <ComingSoon title="Rentals" />
  </TabsContent>
</Tabs>
        <Container className="mt-14 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/services"
            className="border border-[#2C2825] px-8 py-[14px] text-center font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-all duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8]"
          >
            View All Services
          </Link>

          <Link
            href="/booking"
            className="bg-[#2C2825] px-8 py-[14px] text-center font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-opacity duration-200 hover:opacity-80"
          >
            Book Now
          </Link>
        </Container>
      </div>

      {/* Photography modal (no image, just the essentials) */}
      {selected && (
        <div
          className="svc-fade fixed inset-0 z-[70] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={closeAll}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="svc-rise relative max-h-[88vh] w-full overflow-y-auto bg-[#F7F0E8] p-7 sm:max-w-md sm:p-9"
          >
            <button
              type="button"
              autoFocus
              onClick={closeAll}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center text-[#2C2825] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89562]"
            >
              <X size={20} />
            </button>

            <p className="mb-3 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
              Photography
            </p>

            <h3
              id="service-modal-title"
              className="mb-4 pr-8 font-serif text-3xl font-light capitalize italic leading-tight text-[#2C2825]"
            >
              {selected.name}
            </h3>

            {selected.description && (
              <p className="mb-6 line-clamp-4 font-sans text-sm leading-7 text-[#4A4540]">
                {selected.description}
              </p>
            )}

            {details.length > 0 && (
              <dl className="mb-6 divide-y divide-[#DDD4C5] border-y border-[#DDD4C5]">
                {details.map((d) => (
                  <div
                    key={d.label}
                    className="flex items-center justify-between py-3.5"
                  >
                    <dt className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#7B6B52]">
                      {d.label}
                    </dt>
                    <dd className="font-serif text-lg text-[#2C2825]">
                      {d.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {selected.moods && selected.moods.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {selected.moods.map((mood) => (
                  <span
                    key={mood.id}
                    className="rounded-full border border-[#2C2825]/20 px-3 py-1.5 font-sans text-[0.68rem] text-[#4A4540]"
                  >
                    {mood.name}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 grid grid-cols-2 gap-3">
              <Link
                href={`/services/${selected.slug}`}
                className="border border-[#2C2825] px-4 py-4 text-center font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-colors duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8]"
              >
                Read more
              </Link>

              <Link
                href={`/booking?service=${selected.slug}`}
                className="bg-[#2C2825] px-4 py-4 text-center font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-colors duration-200 hover:bg-[#A17C4D]"
              >
                Book
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Makeup modal: details on top, every image visible below */}
      {selectedMakeup && (
        <div
          className="svc-fade fixed inset-0 z-[70] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={closeAll}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="makeup-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="svc-rise relative max-h-[92vh] w-full overflow-y-auto bg-[#F7F0E8] sm:max-w-3xl"
          >
            <button
              type="button"
              autoFocus
              onClick={closeAll}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-[#F7F0E8]/90 text-[#2C2825] transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89562]"
            >
              <X size={20} />
            </button>

            {/* Details */}
            <div className="p-7 sm:p-10">
              <p className="mb-3 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
                Makeup
              </p>

              <h3
                id="makeup-modal-title"
                className="mb-4 pr-8 font-serif text-3xl font-light capitalize italic leading-tight text-[#2C2825] md:text-4xl"
              >
                {selectedMakeup.name}
              </h3>

              {selectedMakeup.description && (
                <p className="mb-6 max-w-xl font-sans text-sm leading-7 text-[#4A4540]">
                  {selectedMakeup.description}
                </p>
              )}

              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                {makeupDetails.length > 0 && (
                  <dl className="flex gap-8">
                    {makeupDetails.map((d) => (
                      <div key={d.label}>
                        <dt className="mb-1 font-sans text-[0.6rem] font-medium uppercase tracking-[0.16em] text-[#7B6B52]">
                          {d.label}
                        </dt>
                        <dd className="font-serif text-xl text-[#2C2825]">
                          {d.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {/* <Link
                  href="/booking"
                  className="group inline-flex items-center justify-center gap-2 bg-[#2C2825] px-8 py-4 font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-colors duration-200 hover:bg-[#A17C4D]"
                >
                  Book
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link> */}
              </div>
            </div>

            {/* All images, no clicking needed */}
            {selectedMakeup.images.length > 0 && (
              <div
                className={`grid gap-1 px-1 pb-1 ${
                  selectedMakeup.images.length === 1
                    ? "grid-cols-1"
                    : "grid-cols-2"
                }`}
              >
                {selectedMakeup.images.map((src, i) => (
                  <div
                    key={`${selectedMakeup.id}-${i}`}
                    className="aspect-[3/4] overflow-hidden bg-[#DDD4C5]"
                  >
                    <img
                      src={src}
                      alt={`${selectedMakeup.name} ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

const ComingSoon = ({ title }: { title: string }) => (
  <div className="flex min-h-[320px] flex-col items-center justify-center px-4 text-center">
    <span className="mb-6 h-px w-10 bg-[#B89562]" />

    <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
      Something beautiful is coming
    </p>

    <h3 className="mb-6 font-serif text-4xl font-light italic text-[#2C2825] md:text-5xl">
      {title}
    </h3>

    <span className="rounded-full border border-[#2C2825]/25 px-5 py-2 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-[#7B6B52]">
      Coming Soon
    </span>
  </div>
);

export default Services;