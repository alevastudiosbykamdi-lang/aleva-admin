"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "../../components/shared/Container";
import { useCarousel } from "@/src/api/features/home";

const slides = [
  {
    category: "Weddings",
    number: "01",
    image:
      "https://images.unsplash.com/photo-1776266099566-676119a0f06e?w=1920&h=1200&fit=crop&auto=format",
  },
  {
    category: "Portraits",
    number: "02",
    image:
      "https://images.unsplash.com/photo-1784796639738-c8c06b8a89c2?w=1920&h=1200&fit=crop&auto=format",
  },
  {
    category: "Couples",
    number: "03",
    image:
      "https://images.unsplash.com/photo-1536766768598-e09213fdcf22?w=1920&h=1200&fit=crop&auto=format",
  },
  {
    category: "Moments",
    number: "04",
    image:
      "https://images.unsplash.com/photo-1779893529816-e6f028209a3d?w=1920&h=1200&fit=crop&auto=format",
  },
];

const Hero = () => {
  const {
    data: carousel,
    isLoading: carouselLoading,
    isError: carouselError,
  } = useCarousel();
  console.log(carousel, "carousel")
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="relative h-[100svh] min-h-[650px] overflow-hidden bg-[#2C2825]">
      {/* Current Image */}
      <AnimatePresence mode="sync">
        <motion.div
          key={active}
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
            alt={`${slide.category} photography`}
            className="h-full w-full object-cover"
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
      <div className="absolute inset-0 bg-black/20" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

      {/* Main Statement */}
      <Container className="absolute inset-0 z-20 flex items-center ">
        <motion.div
          key={`text-${active}`}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="mb-4 font-sans text-[0.6rem] uppercase tracking-[0.35em] text-white/60">
            {slide.number} — {slide.category}
          </p>

          <h1 className="max-w-[700px] font-serif  text-[clamp(3.5rem,8vw,8rem)] font-light leading-[0.9] tracking-[-0.04em] text-white">
            Stories
            <br />
            worth
            <br />
            <span className="italic">remembering.</span>
          </h1>
        </motion.div>
      </Container>

      {/* Category Navigation */}
      <div className="absolute bottom-10 left-6 z-30 md:left-12 lg:left-20">
        <div className="flex flex-col gap-2">
          {slides.map((item, index) => (
            <button
              key={item.category}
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
                {item.category}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-10 right-6 z-30 flex flex-col items-end gap-5 md:right-12 lg:right-20">
        <Link
          href="/booking"
          className="group flex items-center gap-3 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-white"
        >
          <span>Book a session</span>

          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>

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
            0{slides.length}
          </span>
        </div>
      </div>

      {/* Scroll */}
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
