
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HeroProps } from "./Index";

const About = ({ customizations }: HeroProps) => {
  const about = customizations?.find(
    (item) => item.name === "about-page"
  );

  const AboutUs = about?.options.filter(
    (item) => item.status === "active"
  );

  const aboutContent = AboutUs?.[0];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
        {/* Image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {aboutContent?.imageUrl && (
            <div className="img-hover-zoom aspect-[3/4] max-w-[480px] overflow-hidden bg-[#DDD4C5]">
              <img
                src={aboutContent.imageUrl}
                alt="About Aleva"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
            </div>
          )}

          {/* Years badge */}
          <div className="absolute -bottom-6 -right-6 hidden h-[140px] w-[140px] items-center justify-center bg-[#EDE3D6] md:flex">
            <p className="text-center font-serif text-[2.5rem] font-light italic leading-none text-[#7B6B52]">
              5+
              <br />
              <span className="font-sans text-[0.7rem] font-normal not-italic uppercase tracking-[0.1em] text-[#9E9180]">
                years
              </span>
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="md:pl-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
            About Aleva
          </p>

          <h2 className="mb-6 font-serif text-[clamp(2rem,4vw,3rem)] font-light italic leading-[1.15] text-[#2C2825]">
            {aboutContent?.name ?? ""}
          </h2>

          <div
            className="mb-6 font-sans text-base font-light leading-[1.8] text-[#4A4540]"
            dangerouslySetInnerHTML={{
              __html: aboutContent?.description ?? "",
            }}
          />

          <Link
            href="/about"
            className="inline-block border-b border-[#2C2825] pb-[2px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-opacity hover:opacity-50"
          >
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
