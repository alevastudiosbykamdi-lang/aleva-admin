
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Camera,
} from "lucide-react";
import { EmptyMessage, ErrorMessage, LoadingMessage } from "@/src/components/shared/cards/Index";
import { formatCurrency, getStatusStyle } from "@/utils/dashboard";



interface RecentBookingsProps {
  bookings: any[];
  isLoading: boolean;
  isError: boolean;
}

 const RecentBookings = ({
  bookings,
  isLoading,
  isError,
}: RecentBookingsProps) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#e8dfd5] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee7df] px-5 py-5 sm:px-7">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
            Your schedule
          </p>

          <h2 className="mt-1 font-serif text-2xl text-[#29251f]">
            Recent bookings
          </h2>

          <p className="mt-1 text-xs text-[#887a6d]">
            Your latest studio appointments
          </p>
        </div>

        <Link
          href="/dashboard/bookings"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#9b654b] transition hover:gap-3"
        >
          View all bookings
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="divide-y divide-[#f0ebe5]">
        {isLoading ? (
          <LoadingMessage message="Loading your bookings..." />
        ) : isError ? (
          <ErrorMessage message="We couldn't load your bookings. Please try again." />
        ) : bookings.length === 0 ? (
          <EmptyMessage
            icon={<CalendarDays size={22} />}
            title="Your story starts here"
            description="You haven't made a booking yet. Book your first session to get started."
            href="/booking"
            action="Book a session"
          />
        ) : (
          bookings.map((booking) => (
            <Link
              key={booking.id}
              href={`/dashboard/bookings/${booking.id}`}
              className="group flex flex-col gap-4 px-5 py-5 transition hover:bg-[#fcfaf8] sm:flex-row sm:items-center sm:justify-between sm:px-7"
            >
              <div className="flex min-w-0 items-center gap-4">
                {booking.service.coverImageUrl ? (
                  <img
                    src={booking.service.coverImageUrl}
                    alt={booking.service.name}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#f5efe9] text-[#9b654b]">
                    <Camera size={23} />
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold capitalize text-[#29251f]">
                    {booking.service.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#887a6d]">
                    {booking.schedule.date} · {booking.schedule.startTime}
                  </p>

                  <p className="mt-1 text-xs text-[#a39487]">
                    {formatCurrency(booking.total)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span
                  className={`rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize ${getStatusStyle(
                    booking.status,
                  )}`}
                >
                  {booking.status.replaceAll("_", " ")}
                </span>

                <ArrowRight
                  size={16}
                  className="text-[#b5a99d] transition group-hover:translate-x-1 group-hover:text-[#9b654b]"
                />
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
};
export default RecentBookings