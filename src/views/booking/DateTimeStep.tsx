
import type {
  StudioAvailabilitySlot,
  UnavailableDate,
} from "@/src/api/features/availability";

type DateTimeStepProps = {
  days: (Date | null)[];
  monthName: string;
  selectedDate: Date | null;
  selectedTime: string | null;
  slots: StudioAvailabilitySlot[];
  unavailableDates: UnavailableDate[];
  makeupDurationMinutes: number;
  isLoading: boolean;
  isError: boolean;
  onSelectDate: (date: Date) => void;
  onSelectTime: (time: string) => void;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onBack: () => void;
  onContinue: () => void;
};

const formatDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours && remainingMinutes) {
    return `${hours} hour${hours > 1 ? "s" : ""} ${remainingMinutes} minutes`;
  }

  if (hours) {
    return `${hours} hour${hours > 1 ? "s" : ""}`;
  }

  return `${minutes} minutes`;
};

const DateTimeStep = ({
  days,
  monthName,
  selectedDate,
  selectedTime,
  slots,
  unavailableDates,
  makeupDurationMinutes,
  isLoading,
  isError,
  onSelectDate,
  onSelectTime,
  onPreviousMonth,
  onNextMonth,
  onBack,
  onContinue,
}: DateTimeStepProps) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDateKey = selectedDate
    ? formatDateKey(selectedDate)
    : null;

  const selectedDateSlots = slots.filter(
    (slot) => slot.date === selectedDateKey && slot.isAvailable,
  );

  const isDateAvailable = (date: Date) => {
    const dateKey = formatDateKey(date);

    const isPast = date < today;
    const isBlocked = unavailableDates.some(
      (item) => item.date === dateKey,
    );
    const hasAvailableSlots = slots.some(
      (slot) => slot.date === dateKey && slot.isAvailable,
    );

    return !isPast && !isBlocked && hasAvailableSlots;
  };

  return (
    <div className="anim-fade-up">
      <h2 className="mb-8 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
        Pick your date & time
      </h2>

      {makeupDurationMinutes > 0 && (
        <div className="mb-8 border-2 border-[#7B6B52] bg-[#EDE3D6] p-5">
          <p className="mb-2 font-['Outfit'] text-xs font-bold uppercase tracking-[0.14em] text-[#7B6B52]">
            Important: Makeup Scheduling
          </p>

          <h3 className="mb-3 font-['Fraunces'] text-2xl font-semibold text-[#2C2825]">
            Your makeup time takes {formatDuration(makeupDurationMinutes)}.
          </h3>

          <p className="font-['Outfit'] text-sm leading-relaxed text-[#2C2825]">
            Please choose your photoshoot start time with your makeup
            preparation time in mind. Your makeup will be scheduled to
            finish just before your photoshoot begins.
          </p>

          <p className="mt-3 font-['Outfit'] text-sm font-bold text-[#7B6B52]">
            IMPORTANT: The time slots below are for your PHOTOSHOOT
            start time, NOT your makeup start time.
          </p>
        </div>
      )}

      <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Calendar */}
        <div className="bg-[#EDE3D6] p-6 md:p-7">
          <div className="mb-5 flex items-center justify-between">
            <button
              onClick={onPreviousMonth}
              className="text-xl text-[#2C2825] transition-opacity hover:opacity-60"
            >
              ←
            </button>

            <p className="font-['Outfit'] text-xs font-semibold uppercase tracking-[0.1em] text-[#2C2825]">
              {monthName}
            </p>

            <button
              onClick={onNextMonth}
              className="text-xl text-[#2C2825] transition-opacity hover:opacity-60"
            >
              →
            </button>
          </div>

          <div className="mb-2 grid grid-cols-7">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div
                key={day}
                className="py-2 text-center font-['Outfit'] text-[10px] tracking-[0.08em] text-[#9E9180]"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (!day) {
                return <div key={index} />;
              }

              const available = !isLoading && !isError && isDateAvailable(day);

              const isSelected =
                selectedDate?.toDateString() === day.toDateString();

              return (
                <button
                  key={index}
                  disabled={!available}
                  onClick={() => onSelectDate(day)}
                  className={`flex aspect-square items-center justify-center rounded-full font-['Outfit'] text-xs transition-colors ${
                    isSelected
                      ? "bg-[#2C2825] text-[#F7F0E8]"
                      : available
                        ? "text-[#2C2825] hover:bg-[#DDD4C5]"
                        : "cursor-default text-[#9E9180] opacity-35"
                  }`}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-4 font-['Outfit'] text-[10px] text-[#9E9180]">
            {isLoading
              ? "Loading availability..."
              : isError
                ? "Unable to load availability"
                : "Greyed dates are unavailable"}
          </div>
        </div>

        {/* Time slots */}
        <div>
          <p className="mb-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
            {selectedDate
              ? selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })
              : "Select a date first"}
          </p>

          {selectedDate && (
            <>
              {isLoading ? (
                <p className="font-['Outfit'] text-sm text-[#9E9180]">
                  Loading time slots...
                </p>
              ) : isError ? (
                <p className="font-['Outfit'] text-sm text-red-600">
                  Could not load available time slots. Please try again.
                </p>
              ) : selectedDateSlots.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {slots
                    .filter((slot) => slot.date === selectedDateKey)
                    .map((slot) => {
                      const isSelected = selectedTime === slot.startTime;

                      return (
                        <button
                          key={slot.startTime}
                          disabled={!slot.isAvailable}
                          onClick={() => onSelectTime(slot.startTime)}
                          className={`border px-3 py-3 font-['Outfit'] text-sm transition-all ${
                            isSelected
                              ? "border-[#2C2825] bg-[#2C2825] text-[#F7F0E8]"
                              : slot.isAvailable
                                ? "border-[#DDD4C5] bg-transparent text-[#2C2825] hover:bg-[#EDE3D6]"
                                : "cursor-not-allowed border-[#DDD4C5] text-[#9E9180] opacity-40"
                          }`}
                        >
                          {slot.startTime}
                          {!slot.isAvailable && (
                            <span className="ml-1 text-[10px]">
                              Full
                            </span>
                          )}
                        </button>
                      );
                    })}
                </div>
              ) : (
                <p className="font-['Outfit'] text-sm text-[#9E9180]">
                  No available time slots for this date.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="border border-[#DDD4C5] bg-transparent px-7 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#2C2825]"
        >
          Back
        </button>

        <button
          onClick={onContinue}
          disabled={!selectedDate || !selectedTime}
          className={`px-10 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8] ${
            selectedDate && selectedTime
              ? "cursor-pointer bg-[#2C2825]"
              : "cursor-not-allowed bg-[#DDD4C5]"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default DateTimeStep;
