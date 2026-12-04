
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "../../components/shared/Container";
import { useCarousel, useCustomizations } from "@/src/api/features/home";
import { CustomizationCategory } from "@/src/types/Index";
import { HeroProps } from "./Index";

type Slide = {
  id: string;
  category: string;
  number: string;
  image: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const Hero = ({ customizations }: HeroProps) => {
  const [active, setActive] = useState(0);

  const slides = useMemo<Slide[]>(() => {
    const hero = customizations?.find(
      (item) => item.slug.toLowerCase() === "hero",
    );

    return (hero?.options ?? [])
      .filter((option) => option.status === "active" && option.imageUrl)
      .map((option, index) => ({
        id: option.id,
        category: option.description ?? "",
        number: pad(index + 1),
        image: option.imageUrl as string,
      }));
  }, [customizations]);

  const isCarousel = slides.length > 1;

  useEffect(() => {
    if (!isCarousel) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isCarousel, slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[Math.min(active, slides.length - 1)];

  return (
    <section className="relative h-[100svh] min-h-[650px] overflow-hidden bg-[#2C2825]">
      {/* Current Image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{
            clipPath: "inset(0 100% 0 0)",
          }}
          animate={{
            clipPath: "inset(0 0% 0 0)",
          }}
          exit={{
            clipPath: "inset(0 0 0 100%)",
          }}
          transition={{
            duration: 1.4,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <motion.img
            src={slide.image}
            alt={slide.category ? `${slide.category} photography` : "Photography"}
            className="h-full w-full object-center object-cover"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 2,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

      {/* Main Statement */}
      <Container className="absolute inset-0 z-20 flex items-end mb-30">
        <motion.div
          key={`text-${slide.id}`}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="mb-4 font-sans text-[0.6rem] font-bold uppercase tracking-[0.35em] text-white/60">
            Inspirations
          </p>

          <h1 className="max-w-[700px] text-5xl  md:text-7xl  font-serif capitalize leading-[0.9] text-white">
            {slide.category}
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/75 sm:text-base">
            Every moment has a story worth telling. Discover photography
            experiences thoughtfully created to capture yours beautifully.
          </p>

       <Link
  href="/services"
  className="group mt-4 lg:mt-8 inline-flex items-center gap-5 border border-white/50 px-3 lg:px-6 py-2 lg:py-4 font-sans text-[10px] md:text-sm font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#2C2825]"
>
  <span> our services</span>
  <span className="transition-transform duration-300 group-hover:translate-x-2">
    →
  </span>
</Link>
        </motion.div>
      </Container>

      {/* Category Navigation (carousel only) */}
      {isCarousel && (
       <div className="absolute mt-4 bottom-10 right-6 z-30 flex flex-col items-end gap-5 md:right-12 lg:right-20">
          <div className="flex flex-col gap-2">
            {slides.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActive(index)}
                className="group flex items-center gap-3 text-left"
              >
                <motion.span
                  animate={{
                    width: active === index ? 28 : 10,
                    opacity: active === index ? 1 : 0.4,
                  }}
                  className="h-px bg-white"
                  transition={{ duration: 0.3 }}
                />

                <span
                  className={`font-sans text-[0.6rem] uppercase tracking-[0.2em] transition-all duration-300 ${
                    active === index
                      ? "text-white"
                      : "text-white/45 group-hover:text-white/80"
                  }`}
                >
                  {item.category || item.number}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Right */}
      {/* <div className="absolute bottom-10 right-6 z-30 flex flex-col items-end gap-5 md:right-12 lg:right-20">
        <Link
          href="/booking"
          className="group flex items-center gap-3 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-white"
        >
          <span>Book a session</span>

          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>

        {isCarousel && (
          <div className="flex items-center gap-3">
            <span className="font-sans text-[0.55rem] text-white/50">
              {slide.number}
            </span>

            <div className="h-px w-16 bg-white/30">
              <motion.div
                className="h-full bg-white"
                animate={{
                  width: `${((active + 1) / slides.length) * 100}%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <span className="font-sans text-[0.55rem] text-white/50">
              {pad(slides.length)}
            </span>
          </div>
        )}
      </div> */}

      <motion.div
        className="absolute bottom-10 left-1/2 z-30 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="h-12 w-px bg-white/50"
          animate={{
            scaleY: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
