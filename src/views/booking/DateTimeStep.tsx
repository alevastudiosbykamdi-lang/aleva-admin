import { isAvailable, timeSlots } from "@/data/booking";

type DateTimeStepProps = {
  days: (Date | null)[];
  monthName: string;
  selectedDate: Date | null;
  selectedTime: string | null;
  onSelectDate: (date: Date) => void;
  onSelectTime: (time: string) => void;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onBack: () => void;
  onContinue: () => void;
};

const DateTimeStep = ({
  days,
  monthName,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onPreviousMonth,
  onNextMonth,
  onBack,
  onContinue,
}: DateTimeStepProps) => {
  return (
    <div className="anim-fade-up">
      <h2 className="mb-8 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
        Pick your date & time
      </h2>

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

              const available = isAvailable(day);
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

          <div className="mt-4 flex flex-wrap gap-4 font-['Outfit'] text-[10px] text-[#9E9180]">
            <span>Greyed = unavailable</span>
            <span>Sundays closed</span>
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
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot;

                return (
                  <button
                    key={slot}
                    onClick={() => onSelectTime(slot)}
                    className={`border px-3 py-3 font-['Outfit'] text-sm transition-all ${
                      isSelected
                        ? "border-[#2C2825] bg-[#2C2825] text-[#F7F0E8]"
                        : "border-[#DDD4C5] bg-transparent text-[#2C2825] hover:bg-[#EDE3D6]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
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