"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Container from "../../components/shared/Container";
import { HeroProps } from "./Index";
import useIsMobile from "@/utils/useIsMobile";

const SelectedWork = ({ customizations }: HeroProps) => {
  const moments = customizations?.find((item) => item.name === "Moments");

  const images = (moments?.options ?? [])
    .filter((item) => item.status === "active" && item.imageUrl)
    .map((item, index) => ({
      src: item.imageUrl,
      alt: `Moments image ${index + 1}`,
      id: item.id,
    }));

  if (images.length === 0) return null;

  const marqueeImages = [...images, ...images];
  const isMobile = useIsMobile();
  return (
    <section className="lg:min-h-screen overflow-hidden bg-[#F7F0E8]/95">
      <Container className="py-14 md:py-26">
        {/* Header */}
        <div className="mb-8 flex items-end justify-between md:mb-16">
          <div>
            <p className="mb-4 font-sans text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[#7B6B52]">
              Gallery
            </p>

            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-[black]">
              Moments worth
              <br />
              <span className="italic">remembering.</span>
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="hidden border-b border-[#2C2825] pb-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#2C2825] transition-opacity hover:opacity-50 md:block"
          >
            View All
          </Link>
        </div>

        <div className="flex flex-col gap-0 overflow-hidden">
          {/* <img
            src={isMobile ? "/film.png" : "/film.jpg"}
            alt=""
            aria-hidden="true"
            className="block h-3 w-full object-cover md:h-3.5 md:object-fill"
          /> */}

          <div className="overflow-hidden">
            <motion.div
              className="flex w-max gap-3 md:gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 50,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {marqueeImages.map((image, index) => (
                <div
                  key={`${image.id}-${index}`}
                  className="group w-[calc(50vw-30px)] shrink-0 overflow-hidden md:w-[calc((min(100vw-160px,1200px)-48px)/4)]"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={image.src ?? ""}
                      alt={image.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* <img
            src={isMobile ? "/film.png" : "/film.jpg"}
            alt=""
            aria-hidden="true"
            className="block h-3 w-full object-cover md:h-3.5 md:object-fill"
          /> */}
        </div>
      </Container>

      {/* Footer */}
      {/* <div className="mt-10 flex items-center justify-between">
          <p className="font-sans text-[0.6rem] uppercase tracking-[0.2em] text-[#7B6B52]">
            A collection of moments
          </p>

          <Link
            href="/portfolio"
            className="border-b border-[#2C2825] pb-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#2C2825] transition-opacity hover:opacity-50 md:hidden"
          >
            View All
          </Link>
        </div> */}
    </section>
  );
};

export default SelectedWork;
