
import { BookingDetails } from "@/data/booking";

type SessionDetailsStepProps = {
  details: BookingDetails;
  onChange: (field: keyof BookingDetails, value: string) => void;
  onBack: () => void;
  onContinue: () => void;
};

const SessionDetailsStep = ({
  details,
  onChange,
  onBack,
  onContinue,
}: SessionDetailsStepProps) => {
  const isOutdoor = details.location !== "At Our Studio" && details.location !== "";

  const textareaFields = [
    {
      field: "requests" as const,
      label: "Special Requests",
      placeholder: "Any specific shots, poses, or ideas you have in mind...",
    },
    {
      field: "notes" as const,
      label: "Additional Notes",
      placeholder: "Anything else I should know...",
    },
  ];

  const fieldClassName =
    "w-full border border-transparent bg-[#EDE3D6] px-4 py-3.5 font-['Outfit'] text-sm text-[#2C2825] outline-none placeholder:text-[#9E9180] focus:border-[#9E9180]";

  const labelClassName =
    "mb-2 block font-['Outfit'] text-xs font-medium uppercase tracking-[0.12em] text-[#4A4540]";

  return (
    <div className="anim-fade-up">
      <h2 className="mb-8 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
        Tell me about your session
      </h2>

      <div className="mb-10 flex flex-col gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={labelClassName}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={details.email}
              onChange={(event) => onChange("email", event.target.value)}
              placeholder="Enter your email address..."
              className={fieldClassName}
            />
          </div>

          <div>
            <label htmlFor="phoneNumber" className={labelClassName}>
              Phone Number
            </label>
            <input
              id="phoneNumber"
              type="tel"
              value={details.phoneNumber}
              onChange={(event) => onChange("phoneNumber", event.target.value)}
              placeholder="Enter your phone number..."
              className={fieldClassName}
            />
          </div>
        </div>

        <div>
          <label className={labelClassName}>
            Where would you like your session?
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onChange("location", "At Our Studio")}
              className={`border p-5 text-left transition-colors ${
                details.location === "At Our Studio"
                  ? "border-[#7B6B52] bg-[#EDE3D6]"
                  : "border-[#DDD4C5] bg-transparent"
              }`}
            >
              <span className="block font-['Fraunces'] text-xl text-[#2C2825]">
                At Our Studio
              </span>
              <span className="mt-2 block font-['Outfit'] text-xs text-[#9E9180]">
                Have your session at our studio.
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChange("location", "Outdoor Location")}
              className={`border p-5 text-left transition-colors ${
                isOutdoor
                  ? "border-[#7B6B52] bg-[#EDE3D6]"
                  : "border-[#DDD4C5] bg-transparent"
              }`}
            >
              <span className="block font-['Fraunces'] text-xl text-[#2C2825]">
                Outdoor Location
              </span>
              <span className="mt-2 block font-['Outfit'] text-xs text-[#9E9180]">
                Choose your own preferred location.
              </span>
            </button>
          </div>
        </div>

        {isOutdoor && (
          <div>
            <label htmlFor="outdoor-location" className={labelClassName}>
              Preferred Outdoor Location
            </label>

            <input
              id="outdoor-location"
              type="text"
              value={details.location === "Outdoor Location" ? "" : details.location}
              onChange={(event) => onChange("location", event.target.value)}
              placeholder="Enter your preferred location or address..."
              className={fieldClassName}
            />
          </div>
        )}

        <div>
          <label htmlFor="people" className={labelClassName}>
            Number of People
          </label>

          <input
            id="people"
            type="text"
            value={details.people}
            onChange={(event) => onChange("people", event.target.value)}
            placeholder="e.g. Just me, 2 people, family of 4..."
            className={fieldClassName}
          />
        </div>

        {textareaFields.map(({ field, label, placeholder }) => (
          <div key={field}>
            <label htmlFor={field} className={labelClassName}>
              {label}
            </label>

            <textarea
              id={field}
              value={details[field]}
              onChange={(event) => onChange(field, event.target.value)}
              placeholder={placeholder}
              rows={3}
              className={`${fieldClassName} resize-y`}
            />
          </div>
        ))}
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
          className="bg-[#2C2825] px-10 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8]"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default SessionDetailsStep;
