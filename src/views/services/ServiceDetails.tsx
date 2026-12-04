"use client";

import {
  useStudioService,
  useStudioServices,
  StudioService,
} from "@/src/api/features/services";
import Link from "next/link";
import { useState } from "react";

interface ServiceDetailProps {
  slug: string;
}

const ServiceDetail = ({ slug }: ServiceDetailProps) => {
  const { data: service, isLoading, isError } = useStudioService(slug);
  console.log(service);

  const { data: servicesResponse } = useStudioServices();

  const services =
    (servicesResponse as { data?: StudioService[] } | undefined)?.data ?? [];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const includes = Array.isArray(service?.metadata?.includes)
    ? (service.metadata.includes as string[])
    : [];

  const faqs = [
    {
      q: "How far in advance should I book?",
      a: "We recommend booking at least 2–3 weeks in advance to secure your preferred date. However, feel free to reach out for last-minute availability.",
    },
    {
      q: "What should I wear to my session?",
      a: "Once your booking is confirmed, we'll guide you through outfit choices and styling to ensure you feel comfortable and confident.",
    },
    {
      q: "When will I receive my edited photos?",
      a: "Your edited photographs will typically be delivered within 2–3 weeks after your session.",
    },
    {
      q: "Can I request additional edited photos?",
      a: "Absolutely! Additional edited images can be requested after your session for an additional fee.",
    },
  ];

  const formatDuration = (minutes: number | null) => {
    if (!minutes) return "Not specified";

    if (minutes < 60) return `${minutes} minutes`;

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return remainingMinutes
      ? `${hours} hr ${remainingMinutes} min`
      : `${hours} ${hours === 1 ? "hour" : "hours"}`;
  };

  const formatPrice = (price: number | null) => {
    if (price === null || price === undefined) return "Contact us";

    return `₦${price.toLocaleString("en-NG")}`;
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#F7F0E8]">
        <p className="font-sans text-sm text-[#8A8178]">Loading service...</p>
      </div>
    );
  }

  if (isError || !service) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F0E8] px-6 text-center">
        <h2 className="font-serif text-3xl text-[#29231F]">
          Service not found
        </h2>

        <p className="mt-3 max-w-md font-sans text-sm text-[#8A8178]">
          We couldn't find the service you're looking for. It may have been
          removed or is currently unavailable.
        </p>

        <Link
          href="/services"
          className="mt-8 inline-flex bg-[#29231F] px-8 py-3 font-sans text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#51463D]"
        >
          View all services
        </Link>
      </div>
    );
  }

  const relatedServices = services
    .filter((item) => item.slug !== service.slug && item.isActive)
    .slice(0, 4);

  return (
    <main className="bg-[#F7F0E8]">
      {/* Hero */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden bg-[#29231F]">
        {service.coverImageUrl && (
          <img
            src={service.coverImageUrl}
            alt={service.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:px-12 lg:pb-24">
          <p className="mb-4 font-sans text-xs uppercase tracking-[0.35em] text-white/70">
            Our Services
          </p>

          <h1 className="max-w-4xl font-serif text-5xl capitalize leading-[1.1] text-white md:text-7xl">
            {service.name}
          </h1>

          {service.tagline && (
            <p className="mt-5 max-w-xl font-sans text-base font-light text-white/80 md:text-lg">
              {service.tagline}
            </p>
          )}
        </div>
      </section>

      {/* Service Content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:px-12 lg:grid-cols-[1fr_360px] lg:gap-20 lg:py-24">
        <div>
          {/* Description */}
          <div className="mb-16">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-[black] transition"
            >
              <span>←</span> All services
            </Link>

            <p className="mb-4 font-sans text-xs uppercase tracking-[0.3em] text-[#A18B76]">
              About this experience
            </p>

            <h2 className="mb-7 max-w-2xl capitalize font-serif text-3xl leading-tight text-[#29231F] md:text-4xl">
              {service.tagline}
            </h2>

            {service.description && (
              <div
                className="max-w-3xl whitespace-pre-line font-sans text-base font-light leading-[1.9] text-[#625950]"
                dangerouslySetInnerHTML={{
                  __html: service.description,
                }}
              />
            )}
          </div>

          {/* Session Details */}
          <div className="mb-16 grid grid-cols-1 border-y border-[#DCD1C5] py-8 sm:grid-cols-3">
            <div className="border-b border-[#DCD1C5] pb-6 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
              <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.25em] text-[#9A8D80]">
                Starting price
              </p>

              <p className="font-serif text-2xl text-[#29231F]">
                {formatPrice(service.startingPrice)}
              </p>
            </div>

            <div className="border-b border-[#DCD1C5] py-6 sm:border-b-0 sm:border-r sm:px-6 sm:py-0">
              <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.25em] text-[#9A8D80]">
                Session duration
              </p>

              <p className="font-serif text-2xl text-[#29231F]">
                {formatDuration(service.durationMinutes)}
              </p>
            </div>

            <div className="pt-6 sm:pl-6 sm:pt-0">
              <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.25em] text-[#9A8D80]">
                Edited photos
              </p>

              <p className="font-serif text-2xl text-[#29231F]">
                {service.estimatedPhotoCount ?? "Not specified"}
              </p>
            </div>
          </div>

          {/* What's Included */}
          {includes.length > 0 && (
            <div className="mb-20">
              <p className="mb-4 font-sans text-xs uppercase tracking-[0.3em] text-[#A18B76]">
                The experience
              </p>

              <h2 className="mb-8 font-serif text-3xl text-[#29231F] md:text-4xl">
                What&apos;s included
              </h2>

              <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
                {includes.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 border-b border-[#DCD1C5] pb-4"
                  >
                    <span className="font-serif text-lg text-[#A18B76]">
                      0{index + 1}
                    </span>

                    <p className="font-sans text-sm font-light leading-7 text-[#625950]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQ */}
          <div className="mb-16">
            <p className="mb-4 font-sans text-xs uppercase tracking-[0.3em] text-[#A18B76]">
              Need to know
            </p>

            <h2 className="mb-8 font-serif text-3xl text-[#29231F] md:text-4xl">
              Frequently asked questions
            </h2>

            <div className="border-t border-[#DCD1C5]">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#DCD1C5]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-serif text-lg text-[#29231F]">
                      {faq.q}
                    </span>

                    <span className="text-xl text-[#A18B76]">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === index && (
                    <p className="max-w-2xl pb-6 font-sans text-sm font-light leading-7 text-[#71675E]">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <aside>
          <div className="sticky top-28 border border-[#DCD1C5] bg-[#F1E8DE] p-7 md:p-9">
            <p className="mb-4 font-sans text-[10px] uppercase tracking-[0.3em] text-[#A18B76]">
              Ready to create memories?
            </p>

            <h3 className="mb-5 font-serif text-3xl leading-tight text-[#29231F]">
              Let&apos;s make something beautiful.
            </h3>

            <p className="mb-8 font-sans text-sm font-light leading-7 text-[#71675E]">
              We&apos;d love to help you create photographs that you&apos;ll
              treasure for years to come. Get in touch to secure your session.
            </p>

            <div className="mb-8 border-y border-[#DCD1C5] py-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="font-sans text-xs text-[#71675E]">
                  Starting from
                </span>

                <span className="font-serif text-xl text-[#29231F]">
                  {formatPrice(service.startingPrice)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="font-sans text-xs text-[#71675E]">
                  Duration
                </span>

                <span className="font-sans text-xs text-[#29231F]">
                  {formatDuration(service.durationMinutes)}
                </span>
              </div>
            </div>

            <Link
              href={`/booking?service=${service.slug}`}
              className="flex w-full items-center justify-center bg-[#29231F] px-6 py-4 font-sans text-[10px] uppercase tracking-[0.25em] text-white transition hover:bg-[#51463D]"
            >
              Book this session
            </Link>

            <p className="mt-6 text-center font-sans text-xs text-[#8A8178]">
              Have questions?{" "}
              <a
                href="mailto:hello@alevaphoto.co"
                className="text-[#29231F] underline underline-offset-4"
              >
                Contact us
              </a>
            </p>
          </div>
        </aside>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="bg-[#EFE5DA] px-6 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-4 font-sans text-xs uppercase tracking-[0.3em] text-[#A18B76]">
                  Explore more
                </p>

                <h2 className="font-serif text-3xl text-[#29231F] md:text-4xl">
                  Other experiences
                </h2>
              </div>

              <Link
                href="/services"
                className="font-sans text-xs uppercase tracking-[0.2em] text-[#625950] underline underline-offset-4 transition hover:text-[#29231F]"
              >
                View all services
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {relatedServices.map((item) => (
                <Link
                  href={`/services/${item.slug}`}
                  key={item.id}
                  className="group"
                >
                  <div className="mb-5 aspect-[4/5] overflow-hidden bg-[#DED2C5]">
                    {item.coverImageUrl ? (
                      <img
                        src={item.coverImageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-sans text-xs text-[#8A8178]">
                        Image unavailable
                      </div>
                    )}
                  </div>

                  <h3 className="font-serif text-xl capitalize text-[#29231F]">
                    {item.name}
                  </h3>

                  {item.tagline && (
                    <p className="mt-2 font-sans text-sm font-light text-[#71675E]">
                      {item.tagline}
                    </p>
                  )}

                  <p className="mt-4 font-sans text-xs uppercase tracking-[0.15em] text-[#A18B76]">
                    Explore service →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ServiceDetail;
