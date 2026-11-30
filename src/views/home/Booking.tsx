import Link from "next/link";
import Container from "../../components/shared/Container";

const Booking = () => {
  return (
    <div>
      <section className="relative flex items-center justify-center overflow-hidden bg-[#EDE3D6] py-32 md:py-40">
        <Container className="relative z-10 text-center">
          <p className="mb-4 font-sans text-[0.7rem] font-medium uppercase tracking-[0.25em] text-[#7B6B52]">
            Ready?
          </p>

          <h2 className="mb-6 font-serif text-[clamp(2.4rem,6vw,5rem)] font-light italic leading-[1.05] text-[#2C2825]">
            Let's create something
            <br />
            beautiful together.
          </h2>

          <p className="mb-12 font-sans text-base font-light leading-[1.7] text-[#4A4540]">
            Every session begins with a conversation. I'd love to hear about
            your vision.
          </p>

          <Link
            href="/booking"
            className="inline-block bg-[#2C2825] px-12 py-[18px] font-sans text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[#F7F0E8] transition-opacity hover:opacity-80"
          >
            Book Your Session
          </Link>
        </Container>
      </section>
    </div>
  );
};

export default Booking;
