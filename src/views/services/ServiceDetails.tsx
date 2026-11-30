"use client";

import { services } from "@/data/services";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";




const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();

  const service = services.find((s) => s.slug === slug) ?? services[3];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#F7F0E8]">
      {/* Hero Image */}
      <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img
          src={service.heroImage}
          alt={service.name}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/15 to-black/45" />

        <div className="relative z-10 flex h-full flex-col justify-end px-8 pb-16 md:px-16 lg:px-24">
          <p className="mb-3 font-['Outfit'] text-[10px] font-medium uppercase tracking-[0.28em] text-white/60">
            Photography Service
          </p>

          <h1 className="font-['Fraunces'] text-5xl font-light italic leading-none text-white md:text-7xl lg:text-8xl">
            {service.name}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tagline & Description */}
            <p className="mb-5 font-['Fraunces'] text-2xl font-light italic text-[#7B6B52] md:text-3xl">
              {service.tagline}
            </p>

            <p className="mb-16 font-['Outfit'] text-base font-light leading-loose text-[#4A4540]">
              {service.description}
            </p>

            {/* Session Details */}
            <div className="mb-16 grid grid-cols-3 gap-6 border-y border-[#DDD4C5] py-8">
              <div>
                <p className="mb-2 font-['Outfit'] text-[10px] uppercase tracking-widest text-[#9E9180]">
                  Starting At
                </p>
                <p className="font-['Fraunces'] text-xl font-light italic text-[#2C2825] md:text-2xl">
                  ${service.price.toLocaleString()}
                </p>
              </div>

              <div>
                <p className="mb-2 font-['Outfit'] text-[10px] uppercase tracking-widest text-[#9E9180]">
                  Duration
                </p>
                <p className="font-['Fraunces'] text-xl font-light italic text-[#2C2825] md:text-2xl">
                  {service.duration}
                </p>
              </div>

              <div>
                <p className="mb-2 font-['Outfit'] text-[10px] uppercase tracking-widest text-[#9E9180]">
                  Edited Photos
                </p>
                <p className="font-['Fraunces'] text-xl font-light italic text-[#2C2825] md:text-2xl">
                  {service.editedPhotos}
                </p>
              </div>
            </div>

            {/* What's Included */}
            <div className="mb-16">
              <h2 className="mb-8 font-['Fraunces'] text-2xl font-light italic text-[#2C2825]">
                What's included
              </h2>

              <ul className="flex flex-col gap-4">
                {service.includes.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDE3D6]">
                      <svg
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                      >
                        <path
                          d="M1 4L3.5 6.5L9 1"
                          stroke="#7B6B52"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>

                    <span className="font-['Outfit'] text-base leading-relaxed text-[#4A4540]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="mb-8 font-['Fraunces'] text-2xl font-light italic text-[#2C2825]">
                Questions & answers
              </h2>

              <div className="flex flex-col">
                {service.faqs.map((faq, i) => (
                  <div key={i} className="border-b border-[#DDD4C5]">
                    <button
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                      onClick={() =>
                        setOpenFaq(openFaq === i ? null : i)
                      }
                    >
                      <span className="font-['Outfit'] text-base font-medium text-[#2C2825]">
                        {faq.q}
                      </span>

                      <span
                        className={`shrink-0 text-xl leading-none text-[#9E9180] transition-transform duration-200 ${
                          openFaq === i ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>

                    {openFaq === i && (
                      <p className="pb-5 font-['Outfit'] text-sm font-light leading-relaxed text-[#4A4540]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[#EDE3D6] p-8">
              <p className="mb-2 font-['Fraunces'] text-2xl font-light italic text-[#2C2825]">
                Ready to book?
              </p>

              <p className="mb-6 font-['Outfit'] text-sm leading-relaxed text-[#9E9180]">
                Secure your date and let's start planning something beautiful
                together.
              </p>

              {/* Booking Details */}
              <div className="mb-6 border-y border-[#DDD4C5] py-5">
                <div className="mb-3 flex justify-between">
                  <span className="font-['Outfit'] text-sm text-[#9E9180]">
                    Starting at
                  </span>

                  <span className="font-['Fraunces'] text-xl italic text-[#2C2825]">
                    ${service.price.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="font-['Outfit'] text-sm text-[#9E9180]">
                    Duration
                  </span>

                  <span className="font-['Outfit'] text-sm font-medium text-[#2C2825]">
                    {service.duration}
                  </span>
                </div>
              </div>

              <Link
                href={`/booking?service=${service.slug}`}
                className="mb-3 block w-full bg-[#2C2825] px-4 py-4 text-center font-['Outfit'] text-xs font-medium uppercase tracking-widest text-[#F7F0E8] transition-all hover:opacity-80"
              >
                Book This Session
              </Link>

              <a
                href="mailto:hello@alevaphoto.co"
                className="block w-full border border-[#DDD4C5] px-4 py-4 text-center font-['Outfit'] text-xs font-medium uppercase tracking-widest text-[#2C2825] transition-all hover:opacity-70"
              >
                Ask a Question
              </a>
            </div>
          </div>
        </div>

        {/* Related Services */}
        <div className="mt-24 border-t border-[#DDD4C5] pt-16">
          <h2 className="mb-10 font-['Fraunces'] text-3xl font-light italic text-[#2C2825]">
            Explore other services
          </h2>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .slice(0, 4)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group"
                >
                  <div className="img-hover-zoom mb-3 aspect-[3/4] overflow-hidden bg-[#DDD4C5]">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <p className="font-['Fraunces'] text-base italic text-[#2C2825]">
                    {s.name}
                  </p>

                  <p className="font-['Outfit'] text-xs text-[#9E9180]">
                    {s.priceLabel}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;