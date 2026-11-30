import { BookingDetails, inspirationPhotos } from "@/data/booking";
import { Service } from "@/data/services";
import Image from "next/image";


type ReviewStepProps = {
  service: Service;
  selectedDate: Date | null;
  selectedTime: string | null;
  selectedInspo: number[];
  details: BookingDetails;
  onBack: () => void;
  onConfirm: () => void;
};

const ReviewStep = ({
  service,
  selectedDate,
  selectedTime,
  selectedInspo,
  details,
  onBack,
  onConfirm,
}: ReviewStepProps) => {
  const rows = [
    {
      label: "Service",
      value: `${service.name} — ${service.priceLabel}`,
    },
    {
      label: "Date",
      value:
        selectedDate?.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }) ?? "—",
    },
    {
      label: "Time",
      value: selectedTime ?? "—",
    },
    {
      label: "Duration",
      value: service.duration,
    },
    {
      label: "Location",
      value: details.location || "To be confirmed",
    },
    {
      label: "Number of People",
      value: details.people || "To be confirmed",
    },
    ...(details.requests
      ? [{ label: "Special Requests", value: details.requests }]
      : []),
    ...(details.notes ? [{ label: "Notes", value: details.notes }] : []),
  ];

  const selectedPhotos = inspirationPhotos.filter((photo) =>
    selectedInspo.includes(photo.id),
  );

  return (
    <div className="anim-fade-up">
      <h2 className="mb-8 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
        Review your booking
      </h2>

      <div className="mb-10 border border-[#DDD4C5]">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex flex-col gap-2 px-6 py-4 sm:flex-row sm:gap-8 ${
              index % 2 !== 0 ? "bg-[#EDE3D6]/30" : ""
            } ${index < rows.length - 1 ? "border-b border-[#DDD4C5]" : ""}`}
          >
            <span className="min-w-[140px] pt-0.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
              {row.label}
            </span>

            <span className="font-['Outfit'] text-sm leading-relaxed text-[#2C2825]">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {selectedPhotos.length > 0 && (
        <div className="mb-10">
          <p className="mb-3 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
            Inspiration ({selectedPhotos.length} selected)
          </p>

          <div className="flex flex-wrap gap-2">
            {selectedPhotos.map((photo) => (
              <div
                key={photo.id}
                className="relative h-[88px] w-[72px] overflow-hidden bg-[#DDD4C5]"
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                //   fill
                  sizes="72px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8 flex items-center justify-between bg-[#EDE3D6] p-6">
        <span className="font-['Outfit'] text-sm font-medium uppercase tracking-[0.1em] text-[#4A4540]">
          Total
        </span>

        <span className="font-['Fraunces'] text-3xl font-light italic text-[#2C2825]">
          {service.priceLabel}
        </span>
      </div>

      <p className="mb-8 font-['Outfit'] text-sm leading-relaxed text-[#9E9180]">
        No payment is required today. After submitting, I'll send you a
        confirmation email within 24 hours with a payment link and session prep
        guide.
      </p>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="border border-[#DDD4C5] bg-transparent px-7 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#2C2825]"
        >
          Back
        </button>

        <button
          onClick={onConfirm}
          className="border-none bg-[#2C2825] px-8 py-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8]"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default ReviewStep;