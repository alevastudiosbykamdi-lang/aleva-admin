import Container from "@/src/components/shared/Container";
import Link from "next/link";

const PHOTOS = {
  hero: "https://images.unsplash.com/photo-1618746647602-1384364ac94b?w=1920&h=1080&fit=crop&auto=format",
  portrait:
    "https://images.unsplash.com/photo-1612242879330-cd06b2696e56?w=800&h=1000&fit=crop&auto=format",
  gear: "https://images.unsplash.com/photo-1769713569350-8da3473eed3a?w=1000&h=700&fit=crop&auto=format",
  bts: "https://images.unsplash.com/photo-1641236210747-48bc43e4517f?w=800&h=900&fit=crop&auto=format",
  lamp: "https://images.unsplash.com/photo-1786849874639-1d77faa6f603?w=600&h=800&fit=crop&auto=format",
};

const values = [
  {
    num: "01",
    title: "Presence over perfection",
    body: "I'm not here to manufacture a polished moment. I'm here to find the real one — the laugh between the poses, the quiet look that says everything.",
  },
  {
    num: "02",
    title: "Light as language",
    body: "Every photograph is a conversation between light and shadow. I chase the golden hours, the soft windows, the unlikely pools of warmth that transform an ordinary setting.",
  },
  {
    num: "03",
    title: "You, unhurried",
    body: "My sessions move at your pace. I build time in to let nerves settle, to wander, to just exist — because the best images come when you forget I am there.",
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

const About = () => {
  return (
    <div className="bg-[#F7F0E8]">
      {/* Hero */}
      <div className="relative h-[85vh] min-h-[540px] overflow-hidden">
        <img
          src={PHOTOS.hero}
          alt="Aleva, photographer"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/45" />

        <Container className="relative z-10 flex h-full flex-col justify-end pb-16  md:pb-24">
          <p className=" text-[10px] font-medium uppercase tracking-[0.28em] text-white/55">
            About
          </p>

          <h1 className="  text-5xl font-light italic leading-none text-white md:text-7xl lg:text-8xl">
            I believe every person
            <br />
            deserves to feel seen.
          </h1>
        </Container>
      </div>

      {/* Intro */}
      <Container className="mx-auto grid  grid-cols-1 items-start gap-16  py-24  md:py-32 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="mb-4  text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
            The Story
          </p>

          <h2 className="mb-8  text-4xl font-light italic leading-tight text-[#2C2825] md:text-5xl">
            Hi — I'm Aleva,
            <br />
            and I love people.
          </h2>

          <p className="mb-6  text-base font-light leading-loose text-[#4A4540]">
            I picked up my first camera at seventeen, photographing friends in
            parks and empty parking lots at dusk. What started as a way to hold
            onto fleeting teenage moments became a practice, then a craft, then
            a calling.
          </p>

          <p className="mb-6  text-base font-light leading-loose text-[#4A4540]">
            Today I'm based in New York, working with couples, families, and
            individuals who want photographs that actually feel like them —
            warm, honest, and quietly extraordinary. I specialise in natural
            light and golden-hour sessions, and I am endlessly fascinated by the
            way real emotion reads on film.
          </p>

          <p className=" text-base font-light leading-loose text-[#4A4540]">
            When I'm not behind a lens, you'll find me at a dim-lit bookshop,
            hunting for the world's best cappuccino, or rewatching old Wong
            Kar-wai films for the colour.
          </p>
        </div>

        <div className="relative">
          <div className="img-hover-zoom aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
            <img
              src={PHOTOS.portrait}
              alt="Aleva, relaxed portrait"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating Quote */}
          <div className="absolute -bottom-8 -left-6 hidden max-w-[240px] bg-[#EDE3D6] p-7 lg:block">
            <p className=" text-base font-light italic leading-relaxed text-[#2C2825]">
              "I want every photo to feel like a memory before it even becomes
              one."
            </p>
          </div>
        </div>
      </Container>

      {/* Stats */}
      <section className="bg-[#2C2825] py-16 md:py-20">
        <div className="mx-auto">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:divide-x md:divide-[#7B6B52]/40">
            {stats.map((s, i) => (
              <div key={i} className="text-center md:px-10">
                <p className="mb-2  text-5xl font-light italic leading-none text-[#F7F0E8] md:text-6xl">
                  {s.value}
                </p>

                <p className=" text-[10px] font-medium uppercase tracking-widest text-[#7B6B52] md:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <Container className="mx-auto   py-24 md:py-32 ">
        <div className="mb-14 max-w-xl">
          <p className="mb-3  text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
            Philosophy
          </p>

          <h2 className=" text-4xl font-light italic leading-tight text-[#2C2825] md:text-5xl">
            How I approach
            <br />
            every session
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">
          {values.map((v) => (
            <div
              key={v.num}
              className="flex flex-col border-t border-[#DDD4C5] pt-8"
            >
              <p className="mb-5  text-3xl font-light italic text-[#DDD4C5]">
                {v.num}
              </p>

              <h3 className="mb-4  text-xl font-normal text-[#2C2825]">
                {v.title}
              </h3>

              <p className=" text-sm font-light leading-loose text-[#4A4540]">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* Behind the Lens */}
      <section className="bg-[#EDE3D6] py-24 md:py-28">
        <Container className="mx-auto ">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-4  text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
                Behind the Lens
              </p>

              <h2 className="mb-8  text-4xl font-light italic leading-tight text-[#2C2825] md:text-5xl">
                The tools that help
                <br />
                me tell your story
              </h2>

              <p className="mb-8  text-base font-light leading-loose text-[#4A4540]">
                I shoot primarily with Sony mirrorless bodies and a small
                collection of prime lenses that I've built a relationship with
                over years. I favour fast, sharp glass that breathes beautifully
                in low light — because the best sessions often happen when the
                sun is almost gone.
              </p>

              <p className=" text-base font-light leading-loose text-[#4A4540]">
                My editing aesthetic is film-adjacent — warm, slightly matte,
                with natural skin tones that don't trend toward orange or green.
                I spend hours in Lightroom because I believe the edit is the
                second half of the photograph.
              </p>

              {/* Equipment */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                {equipment.map((item) => (
                  <div key={item.label} className="bg-[#F7F0E8] p-5">
                    <p className="mb-1  text-[10px] uppercase tracking-wider text-[#9E9180]">
                      {item.label}
                    </p>

                    <p className=" text-sm font-medium text-[#2C2825]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo Collage */}
            <div className="grid grid-cols-2 gap-3 lg:pl-4">
              <div className="img-hover-zoom row-span-2 aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
                <img
                  src={PHOTOS.bts}
                  alt="Photographer at work"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="img-hover-zoom aspect-[4/5] overflow-hidden bg-[#DDD4C5]">
                <img
                  src={PHOTOS.lamp}
                  alt="Camera on desk"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="img-hover-zoom aspect-video overflow-hidden bg-[#DDD4C5]">
                <img
                  src={PHOTOS.gear}
                  alt="Camera gear"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center md:py-32">
        <p className="mb-4  text-xs font-medium uppercase tracking-[0.25em] text-[#7B6B52]">
          Work Together
        </p>

        <h2 className="mx-auto mb-8 max-w-3xl  text-4xl font-light italic leading-tight text-[#2C2825] md:text-6xl">
          I'd love to hear your story before we make it a photograph.
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-block bg-[#2C2825] px-9 py-4  text-xs font-medium uppercase tracking-widest text-[#F7F0E8] transition-opacity hover:opacity-80"
          >
            Get in Touch
          </Link>

          <Link
            href="/portfolio"
            className="inline-block border border-[#2C2825] px-9 py-4  text-xs font-medium uppercase tracking-widest text-[#2C2825] transition-all hover:bg-[#2C2825] hover:text-[#F7F0E8]"
          >
            View Portfolio
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
