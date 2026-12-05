
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  ImagePlus,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  getStudioBooking,
  clearStudioBooking,
} from "@/studio-booking-storage";
import {
  getStudioBookingById,
  submitStudioPaymentProof,
  type StudioBooking,
} from "@/src/api/features/booking";
import { uploadToCloudinary } from "@/utils/uploadToCloudinary";

const BANK_DETAILS = {
  bankName: "ADD BANK NAME",
  accountName: "ADD ACCOUNT NAME",
  accountNumber: "ADD ACCOUNT NUMBER",
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const formattedHour = hours % 12 || 12;

  return `${formattedHour}:${String(minutes).padStart(2, "0")} ${period}`;
};

export default function TransferPaymentPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [bookingId, setBookingId] = useState<string | null>(null);
  const [booking, setBooking] = useState<StudioBooking | null>(null);
  const [bookingError, setBookingError] = useState("");
  const [isLoadingBooking, setIsLoadingBooking] = useState(true);
  const [isReady, setIsReady] = useState(false);

  const [receipt, setReceipt] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedBooking = getStudioBooking();

    if (savedBooking?.bookingId) {
      setBookingId(savedBooking.bookingId);
    }

    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    if (!bookingId) {
      setBookingError(
        "Your booking could not be found. Please return to your booking.",
      );
      setIsLoadingBooking(false);
      return;
    }

    let cancelled = false;

    const fetchBooking = async () => {
      try {
        setIsLoadingBooking(true);
        setBookingError("");

        const result = await getStudioBookingById(bookingId);

        if (!cancelled) {
          setBooking(result);
        }
      } catch (error) {
        if (!cancelled) {
          setBookingError(
            error instanceof Error
              ? error.message
              : "Unable to retrieve your booking details.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingBooking(false);
        }
      }
    };

    fetchBooking();

    return () => {
      cancelled = true;
    };
  }, [bookingId, isReady]);

  useEffect(() => {
    if (!receipt || !receipt.type.startsWith("image/")) {
      setReceiptPreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(receipt);
    setReceiptPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [receipt]);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Unable to copy");
    }
  };

  const handleReceiptChange = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      toast.error("Please select an image or PDF receipt.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Receipt must be 10MB or less.");
      return;
    }

    setReceipt(file);
  };

  const handleSubmit = async () => {
    if (!bookingId || !booking) {
      toast.error("Your booking could not be found.");
      return;
    }

    if (!receipt) {
      toast.error("Please upload your transfer receipt.");
      return;
    }

    try {
      setIsSubmitting(true);

      const { secureUrl, publicId } = await uploadToCloudinary(receipt);

      await submitStudioPaymentProof(bookingId, {
        receiptUrl: secureUrl,
        receiptPublicId: publicId,
      });

      clearStudioBooking();

      toast.success("Receipt submitted successfully.");
      router.push("/success");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to submit your receipt. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const makeupItems =
    booking?.items.filter((item) => item.itemType === "makeup") ?? [];

  if (!isReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F3ED]">
        <Loader2 className="h-6 w-6 animate-spin text-[#806C52]" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F3ED] px-4 py-7 md:px-8 md:py-10">
      <div className="mx-auto max-w-[1180px]">
        <button
          type="button"
          onClick={() => router.push("/payment-choice")}
          className="mb-8 inline-flex items-center gap-2 font-sans text-sm text-[#81776C] transition hover:text-[#2C2825]"
        >
          <ArrowLeft size={16} />
          Back to payment options
        </button>

        <div className="mb-9 flex flex-col justify-between gap-5 border-b border-[#DED5C9] pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9B896F]">
              ALEVA STUDIO / CHECKOUT
            </p>
            <h1 className="font-serif text-4xl font-medium tracking-tight text-[#292622] md:text-5xl">
              Complete your payment
            </h1>
            <p className="mt-3 max-w-xl font-sans text-sm leading-6 text-[#81776C]">
              Your session is almost confirmed. Make your bank transfer and
              submit your receipt below.
            </p>
          </div>

          {booking && (
            <div className="flex items-center gap-2 self-start rounded-full border border-[#D9CEBF] bg-[#F0E8DD] px-4 py-2 md:self-auto">
              <span className="h-2 w-2 rounded-full bg-[#9B896F]" />
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6D5C46]">
                Awaiting payment
              </span>
            </div>
          )}
        </div>

        {bookingError && (
          <div className="mb-7 flex flex-col gap-3 border border-red-200 bg-red-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-sm text-red-700">
              {bookingError}
            </p>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="shrink-0 font-sans text-xs font-semibold text-red-800 underline underline-offset-4"
            >
              Return to homepage
            </button>
          </div>
        )}

        <div className="grid items-start gap-7 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-7">
            <section className="overflow-hidden border border-[#E2D9CE] bg-[#FFFEFC] shadow-[0_8px_30px_rgba(55,43,29,0.035)]">
              <div className="border-b border-[#EEE8E0] px-6 py-5 md:px-8">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B896F]">
                  01 / TRANSFER DETAILS
                </p>
                <h2 className="mt-2 font-serif text-2xl text-[#292622]">
                  Bank account
                </h2>
              </div>

              <div className="p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-sans text-xs text-[#91877B]">
                      Make your transfer to
                    </p>
                    <p className="mt-1 font-sans text-sm font-medium text-[#292622]">
                      Aleva Studio
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EEE7] text-[#806C52]">
                    <FileText size={19} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="divide-y divide-[#EEE8E0] border-y border-[#EEE8E0]">
                  <div className="py-4">
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#A09689]">
                      Bank
                    </p>
                      <p className="mt-1 font-sans text-xs font-semibold tracking-[0.08em] text-[#292622]">
                      {BANK_DETAILS.bankName}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#A09689]">
                        Account name
                      </p>
                      <p className="mt-1 font-sans text-xs font-semibold tracking-[0.08em] text-[#292622]">
                        {BANK_DETAILS.accountName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(BANK_DETAILS.accountName)}
                      aria-label="Copy account name"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E0D6] text-[#806C52] transition hover:bg-[#F5F0E9]"
                    >
                      <Copy size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#A09689]">
                        Account number
                      </p>
                      <p className="mt-1 font-sans text-xs font-semibold tracking-[0.08em] text-[#292622]">
                        {BANK_DETAILS.accountNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(BANK_DETAILS.accountNumber)}
                      aria-label="Copy account number"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8E0D6] text-[#806C52] transition hover:bg-[#F5F0E9]"
                    >
                      <Copy size={15} />
                    </button>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 bg-[#F7F3ED] px-4 py-3">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#806C52]"
                  />
                  <p className="font-sans text-xs leading-5 text-[#776D61]">
                    Please ensure the amount transferred matches your booking
                    total.
                  </p>
                </div>
              </div>
            </section>

            <section className="overflow-hidden border border-[#E2D9CE] bg-[#FFFEFC] shadow-[0_8px_30px_rgba(55,43,29,0.035)]">
              <div className="border-b border-[#EEE8E0] px-6 py-5 md:px-8">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B896F]">
                  02 / PAYMENT PROOF
                </p>
                <h2 className="mt-2 font-serif text-2xl text-[#292622]">
                  Upload your receipt
                </h2>
                <p className="mt-2 font-sans text-xs leading-5 text-[#91877B]">
                  Upload an image or PDF showing your completed transfer.
                </p>
              </div>

              <div className="p-6 md:p-8">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(event) =>
                    handleReceiptChange(event.target.files?.[0])
                  }
                  disabled={isSubmitting}
                />

                {receipt ? (
                  <div className="overflow-hidden border border-[#E8E0D6] bg-white">
                    {receiptPreview ? (
                      <div className="flex h-56 items-center justify-center bg-[#F7F3ED] p-4">
                        <img
                          src={receiptPreview}
                          alt="Payment receipt preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex h-56 flex-col items-center justify-center bg-[#F7F3ED]">
                        <FileText
                          size={34}
                          strokeWidth={1.3}
                          className="text-[#806C52]"
                        />
                        <p className="mt-3 max-w-[85%] break-all text-center font-sans text-sm text-[#292622]">
                          {receipt.name.slice(0,10)}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 px-4 py-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <CheckCircle2
                          size={16}
                          className="shrink-0 text-[#806C52]"
                        />
                        <span className="truncate font-sans text-xs text-[#71675C]">
                          {receipt.name.slice(0,10)}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => {
                          setReceipt(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        className="flex shrink-0 items-center gap-1 font-sans text-xs text-[#9A705D] transition hover:text-[#5C4033] disabled:opacity-50"
                      >
                        <X size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSubmitting}
                    className="group flex min-h-[190px] w-full flex-col items-center justify-center border border-dashed border-[#CFC2B1] bg-[#FAF8F4] px-5 text-center transition hover:border-[#8A765B] hover:bg-[#F7F3ED]"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EEE7DD] text-[#806C52] transition group-hover:bg-[#E7DCCB]">
                      <ImagePlus size={21} strokeWidth={1.5} />
                    </div>
                    <span className="font-serif text-xl text-[#292622]">
                      Select receipt
                    </span>
                    <span className="mt-2 font-sans text-xs text-[#91877B]">
                      Browse your device to upload your payment proof
                    </span>
                    <span className="mt-4 font-sans text-[9px] font-medium uppercase tracking-[0.16em] text-[#A69A8B]">
                      JPG, PNG or PDF · Maximum 10MB
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!receipt || !booking || isSubmitting || !!bookingError}
                  className="mt-6 flex w-full items-center justify-center gap-3 bg-[#302B26] px-6 py-[17px] font-sans text-[11px] font-semibold uppercase tracking-[0.17em] text-white transition hover:bg-[#51463A] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Submitting receipt
                    </>
                  ) : (
                    <>
                      Submit payment receipt
                      <Upload size={15} />
                    </>
                  )}
                </button>

                <p className="mt-4 text-center font-sans text-[11px] leading-5 text-[#A09689]">
                  Your receipt will be reviewed by our team after submission.
                </p>
              </div>
            </section>
          </div>

          <aside className="overflow-hidden border border-[#37312A] bg-[#171512] shadow-[0_12px_36px_rgba(30,24,17,0.12)] lg:sticky lg:top-8">
            <div className="border-b border-[#39332C] bg-[#211E1A] px-6 py-5 md:px-7">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B5A58F]">
                BOOKING OVERVIEW
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#F7F0E8]">
                Your session
              </h2>
            </div>

            <div className="p-6 md:p-7">
              {isLoadingBooking ? (
                <div className="flex min-h-[300px] items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin text-[#BBA17E]" />
                </div>
              ) : booking ? (
                <>
                  <div className="mb-7">
                    <p className="font-sans text-[10px] uppercase tracking-[0.15em] text-[#A99C8B]">
                      Selected service
                    </p>
                    <h3 className="mt-2 font-serif text-2xl capitalize text-[#F7F0E8]">
                      {booking.service.name}
                    </h3>
                  </div>

                  <div className="space-y-6 border-y border-[#39332C] py-6">
                    <div className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#302B26] text-[#D6C2A5]">
                        <Check size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-sans text-[10px] uppercase tracking-[0.13em] text-[#A99C8B]">
                          Photoshoot
                        </p>
                        <p className="mt-1 font-sans text-sm font-medium text-[#F7F0E8]">
                          {booking.schedule.date}
                        </p>
                        <p className="mt-1 font-sans text-xs text-[#B5A795]">
                          {formatTime(booking.schedule.startTime)} –{" "}
                          {formatTime(booking.schedule.endTime)}
                        </p>
                      </div>
                    </div>

                    {makeupItems.length > 0 && (
                      <div className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#302B26] text-[#D6C2A5]">
                          <Check size={16} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-sans text-[10px] uppercase tracking-[0.13em] text-[#A99C8B]">
                            Makeup
                          </p>
                          <div className="mt-1 space-y-1">
                            {makeupItems.map((item, index) => (
                              <p
                                key={`${item.name}-${index}`}
                                className="font-sans text-sm font-medium text-[#F7F0E8]"
                              >
                                {item.name}
                              </p>
                            ))}
                          </div>
                          {booking.makeupSchedule && (
                            <p className="mt-2 font-sans text-xs text-[#B5A795]">
                              {booking.makeupSchedule.startDate} ·{" "}
                              {formatTime(booking.makeupSchedule.startTime)} –{" "}
                              {formatTime(booking.makeupSchedule.endTime)}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#302B26] text-[#D6C2A5]">
                        <Check size={16} />
                      </div>
                      <div>
                        <p className="font-sans text-[10px] uppercase tracking-[0.13em] text-[#A99C8B]">
                          Location
                        </p>
                        <p className="mt-1 break-words font-sans text-sm font-medium text-[#F7F0E8]">
                          {booking.preferredLocation}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#302B26] text-[#D6C2A5]">
                        <Check size={16} />
                      </div>
                      <div>
                        <p className="font-sans text-[10px] uppercase tracking-[0.13em] text-[#A99C8B]">
                          Number of people
                        </p>
                        <p className="mt-1 font-sans text-sm font-medium text-[#F7F0E8]">
                          {booking.numberOfPeople}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 py-6">
                    <div className="flex justify-between gap-3">
                      <span className="font-sans text-xs text-[#A99C8B]">
                        Email
                      </span>
                      <span className="max-w-[65%] break-all text-right font-sans text-xs text-[#E4D9CA]">
                        {booking.email || "—"}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="font-sans text-xs text-[#A99C8B]">
                        Phone
                      </span>
                      <span className="font-sans text-xs text-[#E4D9CA]">
                        {booking.phoneNumber || "—"}
                      </span>
                    </div>
                  </div>

                  <div className="border border-[#514638] bg-[#302B26] p-5 text-white">
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#C9BBA8]">
                      Total booking amount
                    </p>
                    <p className="mt-2 font-serif text-3xl text-[#F7F0E8]">
                      {formatCurrency(booking.total)}
                    </p>
                    <p className="mt-2 font-sans text-[10px] text-[#C9BBA8]">
                      Amount payable by bank transfer
                    </p>
                  </div>
                </>
              ) : (
                <p className="py-10 text-center font-sans text-sm text-[#B5A795]">
                  Booking details are unavailable.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
