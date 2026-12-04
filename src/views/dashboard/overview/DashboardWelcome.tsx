
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Plus,
} from "lucide-react";

interface DashboardWelcomeProps {
  firstName: string;
  nextUpcomingBooking?: any;
  bookingsLoading: boolean;
}

 const DashboardWelcome = ({
  firstName,
  nextUpcomingBooking,
  bookingsLoading,
}: DashboardWelcomeProps) => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#29251f] px-6 py-8 text-white sm:px-10 sm:py-10">
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#c79a7e]/20" />
      <div className="pointer-events-none absolute -right-10 -top-16 h-60 w-60 rounded-full border border-[#c79a7e]/20" />
      <div className="pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-[#9b654b]/20 blur-3xl" />

      <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#d8ad91]">
            Welcome to your Aleva space
          </p>

          <h1 className="max-w-xl font-serif text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">
            Hi there,
            <br />
            <span className="italic text-[#d8ad91]">
              Aleva.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
            Welcome back, {firstName}. Your bookings, photographs and
            studio experience, all in one beautiful place.
          </p>

          {/* <Link
            href="/booking"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#f3ebe2] px-6 py-3.5 text-sm font-semibold text-[#29251f] transition hover:bg-white"
          >
            <Plus size={16} />
            Book a session
            <ArrowRight size={15} />
          </Link> */}
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d8ad91]">
                  What's next
                </p>

                <h2 className="mt-2 font-serif text-2xl text-white">
                  Your next session
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#9b654b]/20 text-[#d8ad91]">
                <CalendarDays size={21} />
              </div>
            </div>

            {bookingsLoading ? (
              <p className="mt-7 text-sm text-white/50">
                Loading your upcoming sessions...
              </p>
            ) : nextUpcomingBooking ? (
              <>
                <div className="mt-7 border-t border-white/10 pt-5">
                  <p className="font-serif text-xl text-white">
                    {nextUpcomingBooking.service.name}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        Date
                      </p>

                      <p className="mt-1 text-sm font-medium text-white">
                        {nextUpcomingBooking.schedule.date}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        Time
                      </p>

                      <p className="mt-1 text-sm font-medium text-white">
                        {nextUpcomingBooking.schedule.startTime}
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/dashboard/bookings/${nextUpcomingBooking.id}`}
                  className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-[#d8ad91] transition hover:text-white"
                >
                  View booking details
                  <ArrowRight size={16} />
                </Link>
              </>
            ) : (
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-sm leading-6 text-white/60">
                  No upcoming sessions yet. Your next memorable
                  moment could start with a booking.
                </p>

                <Link
                  href="/booking"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#d8ad91] hover:text-white"
                >
                  Schedule a session
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>

          <p className="mt-4 text-center text-[9px] font-medium uppercase tracking-[0.3em] text-white/30">
            Your moments, beautifully captured
          </p>
        </div>
      </div>
    </section>
  );
};
export default DashboardWelcome