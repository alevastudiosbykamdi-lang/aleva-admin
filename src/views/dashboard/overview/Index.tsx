
"use client";

import { useMemo } from "react";

import { useGetAuth } from "@/src/api/features/auth";
import { useStudioGalleries } from "@/src/api/features/studio-galleries";
import { useStudioBookings } from "@/src/api/features/booking";
import DashboardOverview from "./Overview";
import RecentBookings from "./RecentBookings";
import QuickAccess from "./QuickAccess";
import PhotoGalleries from "./PhotoGalleries";
import { getUpcomingDate } from "@/utils/dashboard";
import DashboardWelcome from "./DashboardWelcome";


const DashboardPage = () => {
  const { data: profile, isLoading: profileLoading } = useGetAuth();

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

  const upcomingBookings = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return bookings.filter((booking) => {
      const bookingDate = getUpcomingDate(booking.schedule.date);

      return bookingDate !== null && bookingDate >= today;
    });
  }, [bookings]);

  const nextUpcomingBooking = useMemo(
    () =>
      [...upcomingBookings].sort((a, b) => {
        const dateA = getUpcomingDate(a.schedule.date)?.getTime() ?? 0;
        const dateB = getUpcomingDate(b.schedule.date)?.getTime() ?? 0;

        return dateA - dateB;
      })[0],
    [upcomingBookings],
  );

  const recentBookings = useMemo(
    () =>
      [...bookings]
        .sort(
          (a, b) =>
            new Date(b.submittedAt).getTime() -
            new Date(a.submittedAt).getTime(),
        )
        .slice(0, 4),
    [bookings],
  );

  const availableGalleries = useMemo(
    () =>
      [...galleries]
        .filter((gallery) => gallery.status === "available")
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() -
            new Date(a.updatedAt).getTime(),
        )
        .slice(0, 3),
    [galleries],
  );

  const firstName = profile?.fullName?.trim().split(" ")[0] || "there";

  const isOverviewLoading =
    profileLoading || bookingsLoading || galleriesLoading;

  return (
    <div className="space-y-9 pb-10">
      <DashboardWelcome
        firstName={firstName}
        nextUpcomingBooking={nextUpcomingBooking}
        bookingsLoading={bookingsLoading}
      />

      <DashboardOverview
        bookingsCount={bookings.length}
        upcomingCount={upcomingBookings.length}
        galleriesCount={availableGalleries.length}
        isLoading={isOverviewLoading}
      />

      <PhotoGalleries
        galleries={availableGalleries}
        isLoading={galleriesLoading}
        isError={galleriesError}
      />

      <RecentBookings
        bookings={recentBookings}
        isLoading={bookingsLoading}
        isError={bookingsError}
      />


      {/* <QuickAccess /> */}
    </div>
  );
};

export default DashboardPage;
