
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, Eye, Search } from "lucide-react";

import { useStudioBookings } from "@/src/api/features/booking";
import { useStudioGalleries } from "@/src/api/features/studio-galleries";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { formatCurrency, getStatusStyle } from "@/utils/dashboard";
import { DataTable } from "@/src/components/shared/Table";

export default function DashboardBookingsPage() {
  const router = useRouter();

  const {
    data: bookings = [],
    isLoading: bookingsLoading,
    isError: bookingsError,
  } = useStudioBookings();

  const {
    data: galleries = [],
    isLoading: galleriesLoading,
    isError: galleriesError,
  } = useStudioGalleries();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.service.name.toLowerCase().includes(search.toLowerCase()) ||
      booking.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      booking.status.toLowerCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getBookingGallery = (bookingId: string) =>
    galleries.find(
      (gallery) =>
        gallery.bookingId === bookingId &&
        gallery.status === "available" &&
        gallery.originalPhotoCount > 0,
    );

  const columns = [
    {
      header: "Booking",
      cell: (booking: (typeof bookings)[number]) => (
        <div>
          <p className="font-medium capitalize text-[#29251f]">
            {booking.service.name}
          </p>
          <p className="mt-1 text-[10px] text-[#a39487]">
            #{booking.id}
          </p>
        </div>
      ),
    },
    {
      header: "Date",
      cell: (booking: (typeof bookings)[number]) => (
        <div className="flex items-center gap-2">
          <CalendarDays size={14} className="text-[#9b654b]" />
          {booking.schedule.date}
        </div>
      ),
    },
    {
      header: "Time",
      cell: (booking: (typeof bookings)[number]) =>
        booking.schedule.startTime,
    },
    {
      header: "Amount",
      cell: (booking: (typeof bookings)[number]) =>
        formatCurrency(booking.total),
    },
    {
      header: "Status",
      cell: (booking: (typeof bookings)[number]) => (
        <span
          className={`rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize ${getStatusStyle(
            booking.status,
          )}`}
        >
          {booking.status.replaceAll("_", " ")}
        </span>
      ),
    },
    {
      header: "Photos",
      cell: (booking: (typeof bookings)[number]) => {
        const gallery = getBookingGallery(booking.id);

        return gallery ? (
          <div className="flex flex-col items-start gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#58734d]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#58734d]" />
              Photos uploaded
            </span>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                router.push(`/dashboard/selections/${gallery.id}`);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dcd1c2] px-3 py-1.5 text-[10px] font-semibold text-[#9b654b] transition hover:border-[#9b654b] hover:bg-[#f8f3ee]"
            >
              <Eye size={13} />
              View photos
            </button>
          </div>
        ) : (
          <span className="text-[10px] text-[#a39487]">
            Awaiting photos
          </span>
        );
      },
    },
  ];

  const isLoading = bookingsLoading || galleriesLoading;
  const isError = bookingsError || galleriesError;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b654b]">
          Your schedule
        </p>

        <h1 className="mt-2 font-serif text-3xl text-[#29251f] sm:text-4xl">
          Your bookings
        </h1>

        <p className="mt-2 text-sm text-[#887a6d]">
          Keep track of all your studio appointments in one place.
        </p>
      </div>

      <div className="rounded-2xl border border-[#e8dfd5] bg-white p-5 sm:p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-xl text-[#29251f]">
              All bookings
            </h2>

            <p className="mt-1 text-xs text-[#887a6d]">
              {filteredBookings.length} booking
              {filteredBookings.length === 1 ? "" : "s"} found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a39487]"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search bookings..."
                className="h-10 w-full rounded-lg border border-[#e8dfd5] bg-white pl-9 pr-3 text-xs text-[#29251f] outline-none transition focus:border-[#9b654b] sm:w-56"
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value ?? "all")}
            >
              <SelectTrigger className="h-10 w-full rounded-lg border-[#e8dfd5] text-xs sm:w-40">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="pending_review">Pending review</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="in_progress">In progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <p className="py-16 text-center text-xs text-[#887a6d]">
            Loading your bookings...
          </p>
        ) : isError ? (
          <p className="py-16 text-center text-xs text-[#ae5d50]">
            We couldn't load your bookings. Please try again.
          </p>
        ) : (
          <>
            {/* Mobile booking cards */}
            <div className="space-y-4 md:hidden">
              {filteredBookings.length ? (
                filteredBookings.map((booking) => {
                  const gallery = getBookingGallery(booking.id);

                  return (
                    <div
                      key={booking.id}
                      className="rounded-xl border border-[#e8dfd5] bg-[#fcfaf8] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-serif text-lg capitalize text-[#29251f]">
                            {booking.service.name}
                          </h3>

                          <p className="mt-1 text-[10px] text-[#a39487]">
                            #{booking.id}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1.5 text-[10px] font-semibold capitalize ${getStatusStyle(
                            booking.status,
                          )}`}
                        >
                          {booking.status.replaceAll("_", " ")}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#e8dfd5] pt-4">
                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-[#a39487]">
                            Date
                          </p>
                          <p className="mt-1 text-xs text-[#29251f]">
                            {booking.schedule.date}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-[#a39487]">
                            Time
                          </p>
                          <p className="mt-1 text-xs text-[#29251f]">
                            {booking.schedule.startTime}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-[#a39487]">
                            Amount
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#29251f]">
                            {formatCurrency(booking.total)}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] uppercase tracking-wider text-[#a39487]">
                            Photos
                          </p>

                          {gallery ? (
                            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#58734d]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#58734d]" />
                              Uploaded
                            </p>
                          ) : (
                            <p className="mt-1 text-xs text-[#a39487]">
                              Awaiting photos
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[#e8dfd5] pt-4">
                        {gallery ? (
                          <button
                            type="button"
                            onClick={() =>
                              router.push(
                                `/dashboard/selections/${gallery.id}`,
                              )
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#29251f] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#493d32]"
                          >
                            <Eye size={14} />
                            View photos
                          </button>
                        ) : (
                          <div className="rounded-full bg-[#f3ebe2] px-4 py-2.5 text-center text-xs text-[#887a6d]">
                            Photos not available yet
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="py-16 text-center text-xs text-[#887a6d]">
                  No bookings found.
                </p>
              )}
            </div>

            {/* Desktop bookings table */}
            <div className="hidden md:block">
              <DataTable
                columns={columns}
                data={filteredBookings}
                onRowClick={(booking) =>
                  router.push(`/dashboard/bookings/${booking.id}`)
                }
                emptyMessage="No bookings found."
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
