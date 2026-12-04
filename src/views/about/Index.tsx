"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useCustomizations } from "@/src/api/features/home";
import Container from "@/src/components/shared/Container";

/*
  Palette: cream #F7F0E8 · sand #EDE3D6 · tan #DDD4C5
  ink #2C2825 · gold #B89562 · deep gold #A17C4D · muted #7B6B52
*/

const values = [
  {
    n: "01",
    title: "Presence over perfection",
    body: "I'm not here to manufacture a polished moment. I'm here to find the real one: the laugh between the poses, the quiet look that says everything.",
  },
  {
    n: "02",
    title: "Light as language",
    body: "Every photograph is a conversation between light and shadow. I chase the golden hours, the soft windows, the unlikely pools of warmth that transform an ordinary setting.",
  },
  {
    n: "03",
    title: "You, unhurried",
    body: "My sessions move at your pace. I build in time to let nerves settle, to wander, to just exist, because the best images come when you forget I'm there.",
  },
];

const stats = [
  { value: "5+", label: "Years in practice" },
  { value: "300+", label: "Sessions completed" },
  { value: "48", label: "Weddings photographed" },
  { value: "2", label: "Cities called home" },
];

const equipment = [
  { label: "Primary body", value: "Sony A7 IV" },
  { label: "Favourite lens", value: "35mm f/1.4" },
  { label: "Editing suite", value: "Lightroom Classic" },
  { label: "Delivery", value: "Private gallery" },
];

const tags = ["photographer", "people person", "golden hour addict"];

const marquee = [
  "real moments",
  "golden hour",
  "no stiff poses",
  "good light only",
  "main character energy",
  "unhurried sessions",
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89562]";

/* ---------- helpers ---------- */

const useInView = <T extends HTMLElement>(threshold = 0.2) => {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
};

const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        inView
          ? "translate-y-0 opacity-100"
          : "translate-y-5 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      } ${className}`}
    >
      {children}
    </div>
  );
};

// const SpinningBadge = () => (
//   <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#B89562] shadow-[0_8px_24px_-8px_rgba(44,40,37,0.35)] md:h-32 md:w-32">
//     <svg
//       viewBox="0 0 100 100"
//       className="absolute h-full w-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none"
//       aria-hidden
//     >
//       <defs>
//         <path
//           id="badge-circle"
//           d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
//         />
//       </defs>
//       <text className="fill-[#2C2825] text-[9.5px] font-semibold uppercase tracking-[0.22em]">
//         <textPath href="#badge-circle">
//           now booking ✦ now booking ✦ now booking ✦
//         </textPath>
//       </text>
//     </svg>
//     <span className="relative text-2xl text-[#2C2825]" aria-hidden>
//       ✺
//     </span>
//   </div>
// );

const Polaroid = ({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}) => (
  <figure
    className={`bg-[#FBF7F1] p-3 pb-4 shadow-[0_18px_40px_-18px_rgba(44,40,37,0.35)] transition-transform duration-500 ease-out motion-reduce:transition-none ${className}`}
  >
    <div className="aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        decoding="async"
      />
    </div>
    <figcaption className="mt-3 text-center font-serif text-sm italic text-[#2C2825]">
      {caption}
    </figcaption>
  </figure>
);

/* ---------- page ---------- */

const About = () => {
  const { data: customizations, isLoading, isError } = useCustomizations();

  const about = customizations?.find((item) => item.name === "about-page");
  const aboutContent = about?.options.filter(
    (item) => item.status === "active"
  )?.[0];

  const heroImg = "/about-hero.jpg";
  const portraitImg = aboutContent?.imageUrl ?? heroImg;

  return (
    <div className="overflow-x-clip bg-[#F7F0E8] text-[#2C2825]">
      <style>{`
        @keyframes aleva-marquee { to { transform: translateX(-50%); } }
        .aleva-marquee-track { animation: aleva-marquee 32s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .aleva-marquee-track { animation: none; }
        }
      `}</style>

      {/* Hero */}
      <section className="relative pb-20 pt-32 md:pb-28 md:pt-40">
        <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div>
            <div className="mb-8 flex flex-wrap gap-2.5">
              {tags.map((t) => (
                <span
                  key={t}
                  className="inline-block rounded-full border border-[#2C2825]/25 bg-[#EDE3D6]/60 px-4 py-1.5 font-sans text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#2C2825]"
                >
                  {t}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-[clamp(3rem,9vw,7rem)] font-light leading-[0.95] tracking-tight">
              Everyone deserves to feel{" "}
              <span className="relative inline-block italic">
                <span className="relative z-10">seen.</span>
                <span className="absolute inset-x-[-0.1em] bottom-[0.08em] z-0 h-[0.35em] -rotate-1 bg-[#B89562]/50" />
              </span>
            </h1>

            <p className="mt-8 max-w-md font-sans text-base leading-7 text-[#4A4540] md:text-lg">
              Hi, I&apos;m Aleva, and I love people. I take photos that feel like
              a memory before they even become one.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/booking"
                className={`group inline-flex items-center gap-2 rounded-full bg-[#2C2825] px-8 py-4 font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-colors duration-200 hover:bg-[#A17C4D] ${focusRing}`}
              >
                Book a session
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                href="/portfolio"
                className={`rounded-full border border-[#2C2825] px-8 py-4 font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-[#2C2825] hover:text-[#F7F0E8] ${focusRing}`}
              >
                See the work
              </Link>
            </div>
          </div>

          {/* Polaroid stack */}
          <div className="relative mx-auto h-[420px] w-full max-w-[420px] sm:h-[500px]">
            <Polaroid
              src={heroImg}
              alt="Aleva at work"
              caption="golden hour, always"
              className="absolute left-0 top-0 w-[62%] -rotate-6 hover:-rotate-3"
            />
            <Polaroid
              src={portraitImg}
              alt="Aleva, relaxed portrait"
              caption="hi, that's me ✦"
              className="absolute bottom-0 right-0 w-[62%] rotate-6 hover:rotate-3"
            />
            {/* <div className="absolute -top-4 right-0 sm:-right-4">
              <SpinningBadge />
            </div> */}
          </div>
        </Container>
      </section>

      {/* Marquee */}
      <div
        aria-hidden
        className="group overflow-hidden border-y border-[#2C2825]/15 bg-[#EDE3D6] py-4"
      >
        <div className="aleva-marquee-track flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((w, i) => (
            <span
              key={i}
              className="flex items-center px-5 font-serif text-xl font-light italic text-[#2C2825] md:px-6 md:text-2xl"
            >
              {w}
              <span className="ml-10 text-sm text-[#B89562] md:ml-12">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Story */}
      <section className="py-20 md:py-28">
        <Container className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
              The story
            </p>
            <h2 className="mb-8 max-w-lg text-balance font-serif text-4xl font-light leading-[1.1] md:text-5xl">
              Not your usual <span className="italic">photographer.</span>
            </h2>

            {isLoading ? (
              <div className="max-w-[60ch] animate-pulse space-y-3" aria-hidden>
                <div className="h-4 w-full rounded bg-[#DDD4C5]" />
                <div className="h-4 w-11/12 rounded bg-[#DDD4C5]" />
                <div className="h-4 w-full rounded bg-[#DDD4C5]" />
                <div className="h-4 w-2/3 rounded bg-[#DDD4C5]" />
              </div>
            ) : isError ? (
              <p className="max-w-[60ch] text-base leading-[1.85] text-[#4A4540]">
                This section couldn&apos;t load. Refresh the page to try again.
              </p>
            ) : (
              <div
                className="max-w-[60ch] text-[17px] leading-[1.85] text-[#4A4540] [&_a]:underline [&_a]:underline-offset-4 [&_p]:mb-5 [&_p:last-child]:mb-0 [&_strong]:font-medium [&_strong]:text-[#2C2825]"
                dangerouslySetInnerHTML={{
                  __html: aboutContent?.description ?? "",
                }}
              />
            )}

            <dl className="mt-12 grid max-w-[60ch] grid-cols-2 gap-x-8 gap-y-6 border-t border-[#2C2825]/15 pt-8">
              {equipment.map((item) => (
                <div key={item.label}>
                  <dt className="mb-1 font-sans text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#7B6B52]">
                    {item.label}
                  </dt>
                  <dd className="font-serif text-xl">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={150} className="lg:sticky lg:top-28">
            <figure>
              <div className="aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
                <img
                  src={portraitImg}
                  alt="Aleva, relaxed portrait"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <blockquote className="mt-6 border-l-2 border-[#B89562] pl-5 font-serif text-lg italic leading-relaxed text-[#2C2825]">
                &ldquo;I want every photo to feel like a memory before it even
                becomes one.&rdquo;
              </blockquote>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Stats */}
      <section
        aria-label="Photography in numbers"
        className="bg-[#EDE3D6] py-14 md:py-20"
      >
        <Container>
          <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-[#2C2825]/15">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse items-center gap-2 px-2 text-center md:px-8"
              >
                <dt className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#7B6B52]">
                  {s.label}
                </dt>
                <dd className="font-serif text-5xl font-light leading-none md:text-6xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Approach */}
      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <div className="mb-14 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-2xl text-balance font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
                How I <span className="italic">do</span> it.
              </h2>
              <p className="max-w-sm font-sans text-base leading-7 text-[#4A4540]">
                Every photograph starts with a feeling. Here&apos;s what I care
                about before the camera even comes out.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-x-12 gap-y-12 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="border-t border-[#2C2825]/25 pt-7">
                  <span className="mb-6 block font-sans text-xs font-medium tracking-[0.2em] text-[#A17C4D]">
                    {v.n}
                  </span>
                  <h3 className="mb-4 font-serif text-3xl font-light italic leading-tight">
                    {v.title}
                  </h3>
                  <p className="max-w-sm font-sans text-[15px] leading-[1.8] text-[#4A4540]">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-[#2C2825] px-6 py-24 text-center md:py-32">
        <Reveal>
          <h2 className="mx-auto mb-10 max-w-3xl text-balance font-serif text-[clamp(2.25rem,5vw,4rem)] font-light leading-[1.1] text-[#F7F0E8]">
            Tell me your story.{" "}
            <span className="italic">We&apos;ll make it a photograph.</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className={`group inline-flex items-center gap-2 rounded-full bg-[#B89562] px-9 py-4 font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#2C2825] transition-colors duration-200 hover:bg-[#F7F0E8] ${focusRing}`}
            >
              Get in touch
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href="/portfolio"
              className={`rounded-full border border-[#F7F0E8]/40 px-9 py-4 font-sans text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-colors duration-200 hover:bg-[#F7F0E8] hover:text-[#2C2825] ${focusRing}`}
            >
              View portfolio
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default About;