
import { useQuery } from "@tanstack/react-query";
import { apiGet, apiPost, apiPatch } from "../requests/auth";

export interface StudioBookingPayload {
  serviceId: string;
  inspirationIds: string[];
  makeupServiceIds: string[];
  bookingDate: string;
  bookedStartTime: string;
  preferredLocation: string;
  numberOfPeople: number;
  email?: string;
  phoneNumber?: string;
  specialRequests?: string | null;
  additionalNotes?: string | null;
}

export interface UpdateStudioBookingPayload extends StudioBookingPayload {}

export interface StudioBookingItem {
  name: string;
  itemType: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  durationMinutes: number | null;
  imageUrl: string | null;
}

export interface StudioBooking {
  id: string;
  status: string;
  submittedAt: string;
  items: StudioBookingItem[];
  total: number;
  makeupSchedule: {
    startDate: string;
    startTime: string;
    endDate: string;
    endTime: string;
  } | null;
  payment: {
    id: string;
    paymentType: string;
    amount: number;
    paymentStatus: string;
    receiptUrl: string | null;
    receiptPublicId: string | null;
    paymentRejectionReason: string | null;
  };
  email: string | null;
  phoneNumber: string | null;
  schedule: {
    date: string;
    startTime: string;
    endTime: string;
  };
  preferredLocation: string;
  numberOfPeople: number;
  service: {
    id: string;
    name: string;
    slug: string;
    startingPrice: number;
    durationMinutes: number;
    estimatedPhotoCount: number;
    coverImageUrl: string | null;
  };
}

export interface StudioPaymentProofPayload {
  receiptUrl: string;
  receiptPublicId: string;
}

export const createStudioBooking = (payload: StudioBookingPayload) =>
  apiPost<StudioBooking>("/api/studio/bookings", payload);

export const updateStudioBooking = (
  id: string,
  payload: UpdateStudioBookingPayload,
) => apiPatch<StudioBooking>(`/api/studio/bookings/${id}`, payload);

export const getStudioBookingById = (id: string) =>
  apiGet<StudioBooking>(`/api/studio/bookings/${id}`);

export const submitStudioPaymentProof = (
  id: string,
  payload: StudioPaymentProofPayload,
) =>
  apiPatch<StudioBooking["payment"]>(
    `/api/studio/bookings/${id}/payment-proof`,
    payload,
  );
export const getStudioBookings = () =>
  apiGet<StudioBooking[]>("/api/studio/bookings");

export const useStudioBookings = () =>
  useQuery({
    queryKey: ["studio-bookings"],
    queryFn: getStudioBookings,
  });