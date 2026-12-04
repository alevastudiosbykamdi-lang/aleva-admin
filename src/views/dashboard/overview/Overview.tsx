import { SummaryCard } from "@/src/components/shared/cards/Index";
import {
  CalendarDays,
  Camera,
  Clock3,
} from "lucide-react";


interface DashboardOverviewProps {
  bookingsCount: number;
  upcomingCount: number;
  galleriesCount: number;
  isLoading: boolean;
}

 const DashboardOverview = ({
  bookingsCount,
  upcomingCount,
  galleriesCount,
  isLoading,
}: DashboardOverviewProps) => {
  return (
    <section>
      <div className="mb-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b654b]">
          At a glance
        </p>

        <h2 className="mt-1 font-serif text-2xl text-[#29251f]">
          Your overview
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <SummaryCard
          title="Total bookings"
          value={isLoading ? "—" : bookingsCount.toString()}
          description="All your submitted bookings"
          icon={<CalendarDays size={19} />}
          href="/dashboard/bookings"
        />

        <SummaryCard
          title="Upcoming sessions"
          value={isLoading ? "—" : upcomingCount.toString()}
          description="Sessions ahead of you"
          icon={<Clock3 size={19} />}
          href="/dashboard/bookings"
        />

        <SummaryCard
          title="Available galleries"
          value={isLoading ? "—" : galleriesCount.toString()}
          description="Your photos are ready"
          icon={<Camera size={19} />}
          href="/dashboard/galleries"
        />
      </div>
    </section>
  );
};
export default DashboardOverview