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
  const textFields = [
    {
      field: "location" as const,
      label: "Preferred Location",
      placeholder: "e.g. Central Park, Brooklyn, your home...",
    },
    {
      field: "people" as const,
      label: "Number of People",
      placeholder: "e.g. Just me, 2 people, family of 4...",
    },
  ];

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
        {textFields.map(({ field, label, placeholder }) => (
          <div key={field}>
            <label htmlFor={field} className={labelClassName}>
              {label}
            </label>

            <input
              id={field}
              type="text"
              value={details[field]}
              onChange={(event) => onChange(field, event.target.value)}
              placeholder={placeholder}
              className={fieldClassName}
            />
          </div>
        ))}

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