type StepIndicatorProps = {
    current: number;
    total: number;
  };
  
  const StepIndicator = ({ current, total }: StepIndicatorProps) => {
    const stepLabels = [
      "Service",
      "Inspiration",
      "Date & Time",
      "Details",
      "Review",
    ];
  
    return (
      <div className="mb-12 md:mb-16">
        <div className="mb-5 flex items-center">
          {Array.from({ length: total }).map((_, index) => (
            <div
              key={index}
              className={`flex flex-1 items-center last:flex-none`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                  index <= current
                    ? "border-2 border-[#2C2825] bg-[#2C2825]"
                    : "border-2 border-[#DDD4C5] bg-transparent"
                }`}
              >
                {index < current ? (
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path
                      d="M1 5L4.5 8.5L11 1"
                      stroke="#F7F0E8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span
                    className={`font-['Outfit'] text-[11px] font-semibold ${
                      index === current ? "text-[#F7F0E8]" : "text-[#9E9180]"
                    }`}
                  >
                    {index + 1}
                  </span>
                )}
              </div>
  
              {index < total - 1 && (
                <div
                  className={`mx-1 h-px flex-1 ${
                    index < current ? "bg-[#2C2825]" : "bg-[#DDD4C5]"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
  
        <div className="flex justify-between">
          {stepLabels.map((label, index) => (
            <span
              key={label}
              className={`font-['Outfit'] text-[10px] uppercase tracking-widest ${
                index === current
                  ? "font-semibold text-[#2C2825]"
                  : "font-normal text-[#9E9180]"
              } ${index < stepLabels.length - 1 ? "flex-1" : ""}`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    );
  };
  
  export default StepIndicator;