"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import StepIndicator from "./StepIndicator";
import ServiceStep from "./ServiceStep";
import InspirationStep from "./InspirationStep";
import DateTimeStep from "./DateTimeStep";
import SessionDetailsStep from "./SessionDetailsStep";
import ReviewStep from "./ReviewStep";
import BookingSuccess from "./BookingSuccess";
import { BookingDetails, initialBookingDetails, buildDays } from "@/data/booking";
import { services } from "@/data/services";


const Booking = () => {
  const searchParams = useSearchParams();
  const serviceSlug = searchParams.get("service") ?? "portraits";
  const service = services.find((item) => item.slug === serviceSlug) ?? services[0];

  const [step, setStep] = useState(0);
  const [selectedInspo, setSelectedInspo] = useState<number[]>([]);

  const today = new Date();

  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const [details, setDetails] =
    useState<BookingDetails>(initialBookingDetails);

  const [submitted, setSubmitted] = useState(false);

  const days = buildDays(calYear, calMonth);

  const monthName = new Date(calYear, calMonth).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const toggleInspo = (id: number) => {
    setSelectedInspo((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const previousMonth = () => {
    if (calMonth === 0) {
      setCalYear((year) => year - 1);
      setCalMonth(11);
    } else {
      setCalMonth((month) => month - 1);
    }
  };

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalYear((year) => year + 1);
      setCalMonth(0);
    } else {
      setCalMonth((month) => month + 1);
    }
  };

  const updateDetails = (field: keyof BookingDetails, value: string) => {
    setDetails((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  if (submitted) {
    return <BookingSuccess />;
  }

  return (
    <div className="min-h-screen bg-[#F7F0E8]">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:px-8">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 font-['Outfit'] text-xs font-medium uppercase tracking-[0.22em] text-[#7B6B52]">
            Book a Session
          </p>

          <h1 className="font-['Fraunces'] text-4xl font-light italic leading-tight text-[#2C2825] md:text-6xl">
            Let's plan something beautiful
          </h1>
        </div>

        <StepIndicator current={step} total={5} />

        {step === 0 && (
          <ServiceStep
            service={service}
            onContinue={() => setStep(1)}
          />
        )}

        {step === 1 && (
          <InspirationStep
            selectedInspo={selectedInspo}
            onToggle={toggleInspo}
            onBack={() => setStep(0)}
            onContinue={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <DateTimeStep
            days={days}
            monthName={monthName}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onSelectDate={setSelectedDate}
            onSelectTime={setSelectedTime}
            onPreviousMonth={previousMonth}
            onNextMonth={nextMonth}
            onBack={() => setStep(1)}
            onContinue={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <SessionDetailsStep
            details={details}
            onChange={updateDetails}
            onBack={() => setStep(2)}
            onContinue={() => setStep(4)}
          />
        )}

        {step === 4 && (
          <ReviewStep
            service={service}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            selectedInspo={selectedInspo}
            details={details}
            onBack={() => setStep(3)}
            onConfirm={() => setSubmitted(true)}
          />
        )}
      </div>
    </div>
  );
};

export default Booking;