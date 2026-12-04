import { StudioService } from "@/src/api/features/services";
import Image from "next/image";

type InspirationStepProps = {
  selectedInspo: string[];
  service: StudioService;
  onToggle: (id: string) => void;
  onBack: () => void;
  onContinue: () => void;
};

const InspirationStep = ({
  selectedInspo,
  onToggle,
  onBack,
  onContinue,
  service,
}: InspirationStepProps) => {
  return (
    <div className="anim-fade-up">
      <h2 className="mb-3 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
        Choose your inspiration
      </h2>

      <p className="mb-10 font-['Outfit'] text-sm text-[#9E9180]">
        Select any moods that match the style you're envisioning. Choose as
        many as you like.
      </p>

      <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {service?.moods.map((mood) => {
          const isSelected = selectedInspo.includes(mood.id);

          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => onToggle(mood.id)}
              className="group relative aspect-[3/4] overflow-hidden bg-[#DDD4C5]"
            >
              {mood.imageUrl && (
                <Image
                  src={mood.imageUrl}
                  alt={mood.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}

              <div
                className={`absolute inset-0 flex flex-col justify-end p-3 transition-all ${
                  isSelected
                    ? "bg-[rgba(44,40,37,0.5)]"
                    : "bg-gradient-to-t from-black/40 to-transparent"
                }`}
              >
                <p className="font-['Outfit'] text-[10px] font-medium uppercase tracking-[0.12em] text-white">
                  {mood.name}
                </p>
              </div>

              {isSelected && (
                <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#F7F0E8]">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path
                      d="M1 4L3.5 6.5L9 1"
                      stroke="#2C2825"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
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

export default InspirationStep;