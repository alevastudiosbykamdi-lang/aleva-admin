import Link from "next/link";

const BookingSuccess = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F0E8] px-6">
      <div className="mx-auto max-w-md pt-20 text-center">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE3D6]">
          <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
            <path
              d="M2 11L10 19L26 2"
              stroke="#7B6B52"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h2 className="mb-4 font-['Fraunces'] text-[40px] font-light italic text-[#2C2825]">
          You're booked!
        </h2>

        <p className="mb-10 font-['Outfit'] text-base font-light leading-relaxed text-[#4A4540]">
          I'm so excited to work with you! You'll receive a confirmation email
          at hello@alevaphoto.co with all the details.
        </p>

        <Link
          href="/"
          className="inline-block bg-[#2C2825] px-8 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-opacity hover:opacity-80"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default BookingSuccess;