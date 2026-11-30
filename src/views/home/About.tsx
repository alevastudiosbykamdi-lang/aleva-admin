"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const PHOTOS = {
  about:
"https://instagram.flos5-2.fna.fbcdn.net/v/t51.82787-15/561604498_18539302795046222_3194366708926549933_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=Mzc0MDE3OTE5MzMzNDg3OTI5NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=n1TB2TDsbvUQ7kNvwFyDtzQ&_nc_oc=AdoGkYwxhRdNXDrPQW5Cd6Gdd5CG9Dw72aGFgEQQDpoU2yZM3uQWGg1vaFBamLvnF3w&_nc_ad=z-m&_nc_cid=1080&_nc_zt=23&_nc_ht=instagram.flos5-2.fna&_nc_gid=dDFKZ-5DL3I0IIF_dYOMQA&_nc_ss=7a22e&oh=00_AQJXjHxT5v7sGHsd80IhtXlybb6opmzxKzmbTiF6Mun3pA&oe=6AB1ABF5"};

const About = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32 lg:px-16">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
        {/* Image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="img-hover-zoom aspect-[3/4] max-w-[480px] overflow-hidden bg-[#DDD4C5]">
            <img
              src={PHOTOS.about}
              alt="Aleva behind the camera"
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
            />
          </div>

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
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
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
            Hi, I'm Aleva —
            <br />
            a photographer
            <br />
            who loves people.
          </h2>
          <p className="mb-6 font-sans text-base font-light leading-[1.8] text-[#4A4540]">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae
  justo vel neque malesuada tincidunt. Praesent euismod, libero at
  sollicitudin posuere, lorem ipsum dolor sit amet.
</p>

<p className="mb-10 font-sans text-base font-light leading-[1.8] text-[#4A4540]">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae
  sapien eget libero interdum tincidunt. Sed do eiusmod tempor incididunt
  ut labore et dolore magna aliqua.
</p>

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
