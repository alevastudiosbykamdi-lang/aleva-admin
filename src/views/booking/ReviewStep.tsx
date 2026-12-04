
// "use client";

// import { useState } from "react";
// import { BookingDetails, inspirationPhotos } from "@/data/booking";
// import { formatPrice } from "@/lib/utils";
// import { StudioService } from "@/src/api/features/services";
// import { MakeupService } from "@/src/api/features/makeup";
// import { useAuth } from "@/src/providers/query-provider";
// import LoginModal from "@/src/components/shared/modals/LoginModal";
// import { useRouter } from "next/navigation";

// type ReviewStepProps = {
//   service: StudioService;
//   makeupServices: MakeupService[];
//   selectedDate: Date | null;
//   selectedTime: string | null;
//   selectedInspo: string[];
//   selectedMakeup: string[];
//   details: BookingDetails;
//   onBack: () => void;
//   onConfirm: () => void;
// };

// const ReviewStep = ({
//   service,
//   makeupServices,
//   selectedDate,
//   selectedTime,
//   selectedInspo,
//   selectedMakeup,
//   details,
//   onBack,
// }: ReviewStepProps) => {
//   const router = useRouter();
//   const { isAuthenticated: authenticated } = useAuth();
//   const [loginOpen, setLoginOpen] = useState(false);

//   const handleConfirm = () => {
//     if (authenticated) {
//       router.push("/payment-choice");
//       return;
//     }

//     setLoginOpen(true);
//   };

//   const rows = [
//     {
//       label: "Email Address",
//       value: details.email || "Not provided",
//     },
//     {
//       label: "Phone Number",
//       value: details.phoneNumber || "Not provided",
//     },
//     {
//       label: "Service",
//       value: `${service.name} — ${formatPrice(service.startingPrice)}`,
//     },
//     {
//       label: "Date",
//       value:
//         selectedDate?.toLocaleDateString("en-US", {
//           weekday: "long",
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         }) ?? "—",
//     },
//     {
//       label: "Photoshoot Time",
//       value: selectedTime ?? "—",
//     },
//     {
//       label: "Duration",
//       value: service.durationMinutes,
//     },
//     {
//       label: "Location",
//       value: details.location || "To be confirmed",
//     },
//     {
//       label: "Number of People",
//       value: details.people || "To be confirmed",
//     },
//     ...(details.requests
//       ? [{ label: "Special Requests", value: details.requests }]
//       : []),
//     ...(details.notes
//       ? [{ label: "Notes", value: details.notes }]
//       : []),
//   ];

//   const selectedPhotos = inspirationPhotos.filter((photo) =>
//     selectedInspo.includes(String(photo.id)),
//   );

//   const selectedMakeupServices = makeupServices.filter((item) =>
//     selectedMakeup.includes(item.id),
//   );

//   return (
//     <div className="anim-fade-up">
//       <h2 className="mb-8 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
//         Review your booking
//       </h2>

//       <div className="mb-10 border border-[#DDD4C5]">
//         {rows.map((row, index) => (
//           <div
//             key={row.label}
//             className={`flex flex-col gap-2 px-6 py-4 sm:flex-row sm:gap-8 ${
//               index % 2 !== 0 ? "bg-[#EDE3D6]/30" : ""
//             } ${index < rows.length - 1 ? "border-b border-[#DDD4C5]" : ""}`}
//           >
//             <span className="min-w-[140px] pt-0.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
//               {row.label}
//             </span>

//             <span className="font-['Outfit'] text-sm leading-relaxed text-[#2C2825]">
//               {row.value}
//             </span>
//           </div>
//         ))}
//       </div>

//       {selectedMakeupServices.length > 0 && (
//         <div className="mb-10">
//           <p className="mb-3 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
//             Makeup Services ({selectedMakeupServices.length} selected)
//           </p>

//           <div className="border border-[#DDD4C5]">
//             {selectedMakeupServices.map((item, index) => (
//               <div
//                 key={item.id}
//                 className={`flex items-center justify-between gap-4 px-6 py-4 ${
//                   index < selectedMakeupServices.length - 1
//                     ? "border-b border-[#DDD4C5]"
//                     : ""
//                 }`}
//               >
//                 <span className="font-['Outfit'] text-sm text-[#2C2825]">
//                   {item.name}
//                 </span>

//                 <span className="font-['Outfit'] text-sm text-[#7B6B52]">
//                   {item.startingPrice !== null
//                     ? formatPrice(item.startingPrice)
//                     : "Price to be confirmed"}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {selectedPhotos.length > 0 && (
//         <div className="mb-10">
//           <p className="mb-3 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
//             Inspiration ({selectedPhotos.length} selected)
//           </p>

//           <div className="flex flex-wrap gap-2">
//             {selectedPhotos.map((photo) => (
//               <div
//                 key={photo.id}
//                 className="relative h-[88px] w-[72px] overflow-hidden bg-[#DDD4C5]"
//               >
//                 <img
//                   src={photo.src}
//                   alt={photo.label}
//                   sizes="72px"
//                   className="h-full w-full object-cover"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="mb-8 flex items-center justify-between bg-[#EDE3D6] p-6">
//         <span className="font-['Outfit'] text-sm font-medium uppercase tracking-[0.1em] text-[#4A4540]">
//           Total
//         </span>

//         <span className="font-['Fraunces'] text-3xl font-light italic text-[#2C2825]">
//           {formatPrice(service.startingPrice)}
//         </span>
//       </div>

//       <div className="flex gap-4">
//         <button
//           onClick={onBack}
//           className="border border-[#DDD4C5] bg-transparent px-7 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#2C2825]"
//         >
//           Back
//         </button>

//         <button
//           onClick={handleConfirm}
//           className="border-none bg-[#2C2825] px-8 py-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8]"
//         >
//           Confirm Booking
//         </button>
//       </div>

//       <LoginModal open={loginOpen} onOpenChange={setLoginOpen} />
//     </div>
//   );
// };

// export default ReviewStep;


"use client";

import { useState } from "react";
import { BookingDetails, inspirationPhotos } from "@/data/booking";
import { formatPrice } from "@/lib/utils";
import { StudioService } from "@/src/api/features/services";
import { MakeupService } from "@/src/api/features/makeup";
import { useAuth } from "@/src/providers/query-provider";
import LoginModal from "@/src/components/shared/modals/LoginModal";
import { useRouter } from "next/navigation";

type ReviewStepProps = {
  service: StudioService;
  makeupServices: MakeupService[];
  selectedDate: Date | null;
  selectedTime: string | null;
  selectedInspo: string[];
  selectedMakeup: string[];
  details: BookingDetails;
  onBack: () => void;
  onConfirm: () => Promise<void>;
};

const ReviewStep = ({
  service,
  makeupServices,
  selectedDate,
  selectedTime,
  selectedInspo,
  selectedMakeup,
  details,
  onBack,
  onConfirm,
}: ReviewStepProps) => {
  const router = useRouter();
  const { isAuthenticated: authenticated } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onConfirm();
      router.push("/payment-choice");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirm = () => {
    if (authenticated) {
      void handleSubmit();
      return;
    }

    setLoginOpen(true);
  };

  const rows = [
    {
      label: "Email Address",
      value: details.email || "Not provided",
    },
    {
      label: "Phone Number",
      value: details.phoneNumber || "Not provided",
    },
    {
      label: "Service",
      value: `${service.name} — ${formatPrice(service.startingPrice)}`,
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
      label: "Photoshoot Time",
      value: selectedTime ?? "—",
    },
    {
      label: "Duration",
      value: service.durationMinutes,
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
    ...(details.notes
      ? [{ label: "Notes", value: details.notes }]
      : []),
  ];

  const selectedPhotos = inspirationPhotos.filter((photo) =>
    selectedInspo.includes(String(photo.id)),
  );

  const selectedMakeupServices = makeupServices.filter((item) =>
    selectedMakeup.includes(item.id),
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

      {selectedMakeupServices.length > 0 && (
        <div className="mb-10">
          <p className="mb-3 font-['Outfit'] text-xs font-medium uppercase tracking-[0.1em] text-[#9E9180]">
            Makeup Services ({selectedMakeupServices.length} selected)
          </p>

          <div className="border border-[#DDD4C5]">
            {selectedMakeupServices.map((item, index) => (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-4 px-6 py-4 ${
                  index < selectedMakeupServices.length - 1
                    ? "border-b border-[#DDD4C5]"
                    : ""
                }`}
              >
                <span className="font-['Outfit'] text-sm text-[#2C2825]">
                  {item.name}
                </span>

                <span className="font-['Outfit'] text-sm text-[#7B6B52]">
                  {item.startingPrice !== null
                    ? formatPrice(item.startingPrice)
                    : "Price to be confirmed"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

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
                  sizes="72px"
                  className="h-full w-full object-cover"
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
          {formatPrice(service.startingPrice)}
        </span>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="border border-[#DDD4C5] bg-transparent px-7 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#2C2825]"
        >
          Back
        </button>

        <button
          onClick={handleConfirm}
          disabled={isSubmitting}
          className="border-none bg-[#2C2825] px-8 py-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8] disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Confirm Booking"}
        </button>
      </div>

      <LoginModal
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onSuccess={handleSubmit}
      />
    </div>
  );
};

export default ReviewStep;
