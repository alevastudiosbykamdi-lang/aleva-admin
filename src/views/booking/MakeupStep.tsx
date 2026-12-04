
"use client";

import { useMakeupServices, type MakeupService } from "@/src/api/features/makeup";

type MakeupStepProps = {
  selectedMakeup: string[];
  onToggle: (id: string) => void;
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
};

const formatPrice = (price: number | null) =>
  price === null
    ? "Price available on request"
    : `₦${price.toLocaleString("en-NG")}`;

const MakeupStep = ({
  selectedMakeup,
  onToggle,
  onBack,
  onContinue,
  onSkip,
}: MakeupStepProps) => {
  const { data: makeupServices = [], isLoading, isError } = useMakeupServices();

  return (
    <div className="anim-fade-up">
      <div className="mb-8">
        <p className="mb-3 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#7B6B52]">
          Optional Add-on
        </p>

        <h2 className="font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
          Complete your look
        </h2>

        <p className="mt-3 max-w-xl font-['Outfit'] text-sm leading-relaxed text-[#8A8178]">
          Make your session extra special with one of our professional makeup
          services. Select any you'd like to add, or skip this step.
        </p>
      </div>

      {isLoading && (
        <div className="py-12 text-center font-['Outfit'] text-sm text-[#8A8178]">
          Loading makeup services...
        </div>
      )}

      {isError && (
        <div className="border border-[#DDD4C5] p-6">
          <p className="font-['Outfit'] text-sm text-[#8A8178]">
            We couldn't load makeup services right now. You can skip this step
            and continue with your booking.
          </p>
        </div>
      )}

      {!isLoading && !isError && makeupServices.length === 0 && (
        <div className="border border-[#DDD4C5] p-6">
          <p className="font-['Outfit'] text-sm text-[#8A8178]">
            No makeup services are currently available.
          </p>
        </div>
      )}

      {!isLoading && !isError && makeupServices.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {makeupServices.map((item: MakeupService) => {
            const isSelected = selectedMakeup.includes(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggle(item.id)}
                aria-pressed={isSelected}
                className={`overflow-hidden border text-left transition-all ${
                  isSelected
                    ? "border-[#2C2825] bg-[#EDE3D6]"
                    : "border-[#DDD4C5] bg-transparent hover:border-[#9E9180]"
                }`}
              >
                <div className="relative aspect-[4/3] bg-[#EDE3D6]">
                  {item.images?.[0] ? (
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-['Outfit'] text-xs text-[#9E9180]">
                      No image available
                    </div>
                  )}

                  <span
                    className={`absolute right-3 top-3 flex h-6 w-6 items-center justify-center border ${
                      isSelected
                        ? "border-[#2C2825] bg-[#2C2825] text-white"
                        : "border-white bg-[#F7F0E8]/90 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-['Fraunces'] text-xl font-light text-[#2C2825]">
                    {item.name}
                  </h3>

                  {item.description && (
                    <p className="mt-2 line-clamp-2 font-['Outfit'] text-xs leading-relaxed text-[#8A8178]">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-['Outfit'] text-sm text-[#2C2825]">
                      {formatPrice(item.startingPrice)}
                    </span>

                    <span className="font-['Outfit'] text-[10px] uppercase tracking-[0.12em] text-[#7B6B52]">
                      {isSelected ? "Selected" : "Select"}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DDD4C5] pt-6">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#DDD4C5] bg-transparent px-7 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#2C2825]"
        >
          Back
        </button>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onSkip}
            className="border border-[#9E9180] bg-transparent px-6 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#6F6256] transition-colors hover:bg-[#EDE3D6]"
          >
            Skip Makeup
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="bg-[#2C2825] px-7 py-3.5 font-['Outfit'] text-xs font-medium uppercase tracking-[0.14em] text-[#F7F0E8]"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default MakeupStep;
