import { QuickLink } from "@/src/components/shared/cards/Index";
import {
  CalendarDays,
  Camera,
  UserRound,
} from "lucide-react";


 const QuickAccess = () => {
  return (
    <section className="rounded-2xl bg-[#29251f] px-5 py-6 text-white sm:px-7">
      <div className="mb-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c79a7e]">
          Your account
        </p>

        <h2 className="mt-1 font-serif text-2xl">
          Everything in one place
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <QuickLink
          href="/dashboard/bookings"
          icon={<CalendarDays size={18} />}
          title="My bookings"
          description="Your sessions and booking history"
        />

        <QuickLink
          href="/dashboard/galleries"
          icon={<Camera size={18} />}
          title="My galleries"
          description="Your original and edited photos"
        />

        <QuickLink
          href="/dashboard/profile"
          icon={<UserRound size={18} />}
          title="My profile"
          description="Your personal information"
        />
      </div>
    </section>
  );
};

export default QuickAccess