import Container from "../../components/shared/Container";

const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo vel neque malesuada tincidunt.",
    author: "Sarah & James",
    service: "Wedding Photography",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.",
    author: "Priya M.",
    service: "Maternity Session",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae sapien eget libero interdum tincidunt.",
    author: "Camille R.",
    service: "Portrait Session",
  },
];
const Testimonials = () => {
  return (
    <div>
      <section className="bg-[#2C2825] py-24 md:py-32">
        <Container>
          <div className="mb-16 text-center">
            <p className="mb-3 font-sans text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#7B6B52]">
              Kind Words
            </p>

            <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-light italic text-[#F7F0E8]">
              What clients say
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex flex-col border border-[rgba(237,227,214,0.12)] bg-[rgba(237,227,214,0.06)] p-10"
              >
                <p className="mb-8 flex-1 font-serif text-[1.05rem] font-light italic leading-[1.75] text-[#EDE3D6]">
                  "{t.quote}"
                </p>

                <div>
                  <p className="mb-1 font-sans text-[0.85rem] font-medium text-[#F7F0E8]">
                    {t.author}
                  </p>

                  <p className="font-sans text-[0.72rem] tracking-[0.08em] text-[#7B6B52]">
                    {t.service}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Testimonials;
