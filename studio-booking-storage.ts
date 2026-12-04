
import type { BookingDetails } from "@/data/booking";

const STORAGE_KEY = "studio-booking";

export interface StudioBookingState {
  serviceSlug: string;
  bookingId?: string | null;
  step: number;
  selectedInspo: string[];
  selectedMakeup: string[];
  selectedDate: string | null;
  selectedTime: string | null;
  details: BookingDetails;
}

export const saveStudioBooking = (data: StudioBookingState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage may be unavailable or full.
  }
};

export const getStudioBooking = (): StudioBookingState | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return null;

    return JSON.parse(stored) as StudioBookingState;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export const clearStudioBooking = () => {
  localStorage.removeItem(STORAGE_KEY);
};
