import { Service } from "@/data/services";
import { formatPrice } from "@/lib/utils";
import { StudioService } from "@/src/api/features/services";
import Image from "next/image";
import Link from "next/link";


type ServiceStepProps = {
  service: StudioService;
  onContinue: () => void;
};

const ServiceStep = ({ service, onContinue }: ServiceStepProps) => {
  return (
    <div className="anim-fade-up">
      <h2 className="mb-8 font-['Fraunces'] text-[26px] font-light italic text-[#2C2825]">
        Your selected service
      </h2>

      <div className="mb-8 bg-[#EDE3D6] p-6 md:p-8">
        <div className="flex items-start gap-6">
          <div className="relative h-[120px] w-[100px] shrink-0 overflow-hidden bg-[#DDD4C5]">
            <Image
              src={service.coverImageUrl ?? ""}
              alt={service.name}
              width={120}
              height={100}
            //   fill
              className="object-cover w-full h-full"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="mb-1 font-['Fraunces'] text-[22px] font-light italic text-[#2C2825]">
              {service.name}
            </h3>

            <p className="mb-4 font-['Outfit'] text-sm italic text-[#9E9180]">
              {service.tagline}
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <div>
                <p className="font-['Outfit'] text-[10px] uppercase tracking-[0.12em] text-[#9E9180]">
                  Price
                </p>
                <p className="font-['Outfit'] text-sm font-semibold text-[#2C2825]">
                  {formatPrice(service.startingPrice)}
                </p>
              </div>

              <div>
                <p className="font-['Outfit'] text-[10px] uppercase tracking-[0.12em] text-[#9E9180]">
                  Duration
                </p>
                <p className="font-['Outfit'] text-sm font-semibold text-[#2C2825]">
                  {service.durationMinutes}
                </p>
              </div>

              <div>
                <p className="font-['Outfit'] text-[10px] uppercase tracking-[0.12em] text-[#9E9180]">
                  Photos
                </p>
                <p className="font-['Outfit'] text-sm font-semibold text-[#2C2825]">
                  {service.estimatedPhotoCount}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mb-8 font-['Outfit'] text-sm text-[#9E9180]">
        Want a different service?{" "}
        <Link
          href="/services"
          className="text-[#2C2825] underline underline-offset-2"
        >
          Browse all services
        </Link>
      </p>

      <button
        onClick={onContinue}
        className="bg-[#2C2825] px-10 py-4 font-['Outfit'] text-xs font-medium uppercase tracking-[0.16em] text-[#F7F0E8] transition-opacity hover:opacity-80"
      >
        Continue
      </button>
    </div>
  );
};

export default ServiceStep;