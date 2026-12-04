"use client";

import Link from "next/link";
import { useCustomizations } from "@/src/api/features/home";
import Container from "@/src/components/shared/Container";

const values = [
  {
    title: "Presence over perfection",
    body: "I'm not here to manufacture a polished moment. I'm here to find the real one: the laugh between the poses, the quiet look that says everything.",
  },
  {
    title: "Light as language",
    body: "Every photograph is a conversation between light and shadow. I chase the golden hours, the soft windows, the unlikely pools of warmth that transform an ordinary setting.",
  },
  {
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
  { label: "Delivery format", value: "Private gallery" },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B654B]";

const About = () => {
  const {
    data: customizations,
    isLoading,
    isError,
  } = useCustomizations();

  const about = customizations?.find((item) => item.name === "about-page");
  const aboutContent = about?.options.filter(
    (item) => item.status === "active"
  )?.[0];

  return (
    <div className="bg-[#F7F0E8] text-[#2C2825]">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[540px] overflow-hidden">
        <img
          src="/about-hero.jpg"
          alt="Aleva, photographer"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

        <Container className="relative z-10 flex h-full flex-col justify-end pb-14 md:pb-24">
          <h1 className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[1.05] tracking-tight text-white md:text-5xl lg:text-5xl">
            I believe every person deserves to feel seen.
          </h1>
        </Container>
      </section>

      {/* Story */}
      <Container className="grid grid-cols-1 items-start gap-16 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
        <div>
          <h2 className="mb-8 max-w-md text-balance font-serif text-4xl leading-[1.15] md:text-5xl">
            Hi, I'm Aleva, and I love people.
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
              This section couldn't load. Refresh the page to try again.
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
                <dt className="mb-1 text-sm text-[#6B5F4D]">{item.label}</dt>
                <dd className="font-serif text-xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative lg:sticky lg:top-24">
          <div className="img-hover-zoom aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
            <img
              src={aboutContent?.imageUrl ?? "/about-hero.jpg"}
              alt="Aleva, relaxed portrait"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <blockquote className="mt-6 border-l-2 border-[#9B654B] pl-5 font-serif text-lg italic leading-relaxed lg:absolute lg:-bottom-10 lg:-left-10 lg:mt-0 lg:max-w-[270px] lg:border-l-0 lg:bg-[#EDE3D6] lg:p-7">
            "I want every photo to feel like a memory before it even becomes
            one."
          </blockquote>
        </figure>
      </Container>

      {/* Stats */}
      <section
        aria-label="Photography in numbers"
        className="bg-[#2C2825] py-14 md:py-20"
      >
        <Container>
          <dl className="grid grid-cols-2 gap-y-12 md:grid-cols-4 md:divide-x md:divide-white/15">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse items-center gap-3 px-2 text-center md:px-8"
              >
                <dt className="text-sm text-[#C9BBA5]">{s.label}</dt>
                <dd className="font-serif text-5xl font-light leading-none text-[#F7F0E8] md:text-6xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Approach */}
      <section className="bg-[#EFE7DB]">
        <Container className="py-20 md:py-28">
          <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-2 md:items-end md:gap-16">
            <h2 className="text-balance font-serif text-4xl leading-[1.12] tracking-tight md:text-5xl lg:text-6xl">
              How I approach every session.
            </h2>
            <p className="max-w-md text-base leading-[1.85] text-[#4A4540] md:justify-self-end">
              Every photograph begins with a feeling. My approach is centred on
              creating space for genuine moments, thoughtful details and images
              that feel just as beautiful years from now.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t border-[#2C2825]/25 pt-7">
                <h3 className="mb-4 font-serif text-2xl">{v.title}</h3>
                <p className="max-w-sm text-[15px] leading-[1.8] text-[#4A4540]">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center md:py-32">
        <h2 className="mx-auto mb-10 max-w-3xl text-balance font-serif text-4xl font-normal leading-tight md:text-6xl">
          I'd love to hear your story before we make it a photograph.
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className={`inline-block bg-[#2C2825] px-9 py-4 text-sm font-medium tracking-wide text-[#F7F0E8] transition-colors hover:bg-[#9B654B] ${focusRing}`}
          >
            Get in touch
          </Link>

          <Link
            href="/portfolio"
            className={`inline-block border border-[#2C2825] px-9 py-4 text-sm font-medium tracking-wide transition-colors hover:bg-[#2C2825] hover:text-[#F7F0E8] ${focusRing}`}
          >
            View portfolio
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;