
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { apiGet, apiPatch, apiPost } from "../requests/auth";

// ─── Types ─────────────────────────────────────────────

export type StudioBookingStatus =
  | "pending_review"
  | "in_progress"
  | "completed";

export type StudioPaymentStatus =
  | "unpaid"
  | "initializing"
  | "pending"
  | "pending_approval"
  | "paid"
  | "rejected"
  | "failed";

export type StudioCalendarSyncStatus =
  | "pending"
  | "syncing"
  | "synced"
  | "retrying"
  | "failed"
  | "cancelled";

export type StudioNotificationType =
  | "booking_submitted"
  | "booking_cancelled"
  | "payment_receipt_submitted"
  | "payment_approved"
  | "payment_rejected"
  | "booking_rescheduled"
  | "gallery_available"
  | "photo_selections_submitted"
  | "edited_photos_ready";

export interface StudioAdminBookingItem {
  itemType:
    | "studio_service"
    | "inspiration"
    | "makeup"
    | "additional_photos";
  originalId: string;
  slug: string | null;
  name: string;
  description: string | null;
  tagline: string | null;
  imageUrl: string | null;
  imagePublicId: string | null;
  images: string[];
  kind: "photo_inspiration" | "makeup_look" | null;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  durationMinutes: number | null;
  estimatedPhotoCount: number | null;
}

export interface StudioAdminPayment {
  id: string;
  paymentType: "studio";
  method: "bank_transfer" | "paystack";
  reference: string;
  amount: number;
  paymentStatus: StudioPaymentStatus;
  receiptUrl: string | null;
  receiptPublicId: string | null;
  submittedAt: string | null;
  approvedAt: string | null;
  accessCode: string | null;
  authorizationUrl: string | null;
  paymentRejectionReason: string | null;
  reviewedBy: {
    id: string;
    fullName: string | null;
  } | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StudioBookingFinancialSummary {
  originalShootCost: number;
  initialDepositRequired: number;
  totalPaidApproved: number;
  remainingShootBalance: number;
  includedPhotoAllowance: number;
  additionalPhotoCount: number;
  additionalPhotoRate: number;
  additionalPhotoCharges: number;
  additionalPhotoBalance: number;
  totalBookingCost: number;
  totalOutstanding: number;
}

export interface StudioAdminBooking {
  id: string;
  status: StudioBookingStatus;
  submittedAt: string | null;
  items: StudioAdminBookingItem[];
  total: number | null;
  makeupSchedule: {
    startDate: string;
    startTime: string;
    endDate: string;
    endTime: string;
  } | null;
  payment: StudioAdminPayment | null;
  payments: StudioAdminPayment[];
  financialSummary: StudioBookingFinancialSummary | null;
  email: string | null;
  phoneNumber: string | null;
  customer: {
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
  };
  service: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    tagline: string | null;
    startingPrice: number | null;
    durationMinutes: number | null;
    estimatedPhotoCount: number | null;
    coverImageUrl: string | null;
  } | null;
  schedule: {
    dateId: string | null;
    date: string | null;
    slotId: string | null;
    startTime: string | null;
    endTime: string | null;
  } | null;
  preferredLocation: string | null;
  numberOfPeople: number | null;
  specialRequests: string | null;
  additionalNotes: string | null;
  inspirations: Array<{
    id: string;
    title: string;
    imageUrl: string;
    kind: "photo_inspiration" | "makeup_look";
    configuredPrice: number | null;
    makeupPriceSnapshot: number | null;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface StudioBookingFilters {
  status?: StudioBookingStatus;
  paymentStatus?: StudioPaymentStatus;
  serviceId?: string;
  date?: string;
  from?: string;
  to?: string;
  q?: string;
}

export interface UpdateStudioBookingStatusPayload {
  status: StudioBookingStatus;
}

export type ReviewStudioPaymentPayload =
  | {
      paymentStatus: "paid";
      paymentId?: string;
    }
  | {
      paymentStatus: "rejected";
      paymentId?: string;
      paymentRejectionReason: string;
    };

export interface StudioCalendarStatus {
  configured: boolean;
  authorized: boolean;
  accountEmail: string | null;
  synchronization: Array<{
    status: StudioCalendarSyncStatus;
    count: number;
  }>;
}

export interface FailedStudioNotification {
  id: string;
  booking_id: string;
  notification_type: StudioNotificationType;
  recipient_email: string;
  status: "failed";
  retry_count: number;
  next_attempt_at: string;
  last_error: string | null;
  created_at: string;
}

export interface FailedStudioCalendarJob {
  booking_id: string;
  calendar_id: string;
  event_id: string;
  operation: "create" | "update" | "cancel";
  status: "failed";
  retry_count: number;
  next_attempt_at: string;
  last_error: string | null;
  updated_at: string;
}

export interface FailedStudioIntegrations {
  notifications: FailedStudioNotification[];
  calendar: FailedStudioCalendarJob[];
}

// ─── Query Keys ─────────────────────────────────────────

export const STUDIO_BOOKINGS_KEY = ["admin-studio-bookings"];
export const STUDIO_CALENDAR_KEY = ["admin-studio-calendar"];
export const STUDIO_FAILED_INTEGRATIONS_KEY = [
  "admin-studio-failed-integrations",
];

// ─── API Requests ────────────────────────────────────────

export const getAdminStudioBookings = (filters?: StudioBookingFilters) => {
  const params = new URLSearchParams();

  Object.entries(filters ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, value);
    }
  });

  const query = params.toString();

  return apiGet<StudioAdminBooking[]>(
    `/api/admin/studio/bookings${query ? `?${query}` : ""}`,
  );
};

export const getAdminStudioBookingById = (id: string) =>
  apiGet<StudioAdminBooking>(`/api/admin/studio/bookings/${id}`);

export const updateAdminStudioBookingStatus = ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateStudioBookingStatusPayload;
}) =>
  apiPatch<StudioAdminBooking>(
    `/api/admin/studio/bookings/${id}/status`,
    payload,
  );

export const reviewAdminStudioPayment = ({
  id,
  payload,
}: {
  id: string;
  payload: ReviewStudioPaymentPayload;
}) =>
  apiPatch<StudioAdminBooking>(
    `/api/admin/studio/bookings/${id}/payment`,
    payload,
  );

export const startStudioCalendarAuthorization = () =>
  apiGet<{ authorizationUrl: string }>(
    "/api/admin/studio/calendar/oauth/start",
  );

export const getStudioCalendarStatus = () =>
  apiGet<StudioCalendarStatus>(
    "/api/admin/studio/calendar/oauth/status",
  );

export const retryStudioCalendarSync = (bookingId: string) =>
  apiPost<{ bookingId: string; status: "pending" }>(
    `/api/admin/studio/bookings/${bookingId}/calendar/retry`,
    {},
  );

export const getFailedStudioIntegrations = () =>
  apiGet<FailedStudioIntegrations>(
    "/api/admin/studio/integrations/failed",
  );

export const retryStudioNotification = (notificationId: string) =>
  apiPost<{ id: string; status: "pending" }>(
    `/api/admin/studio/notifications/${notificationId}/retry`,
    {},
  );

// ─── Helpers ────────────────────────────────────────────

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong.";

// ─── Queries ─────────────────────────────────────────────

export const useAdminStudioBookings = (filters?: StudioBookingFilters) =>
  useQuery({
    queryKey: [...STUDIO_BOOKINGS_KEY, filters],
    queryFn: () => getAdminStudioBookings(filters),
  });

export const useAdminStudioBooking = (id: string) =>
  useQuery({
    queryKey: [...STUDIO_BOOKINGS_KEY, id],
    queryFn: () => getAdminStudioBookingById(id),
    enabled: !!id,
  });

export const useStudioCalendarStatus = () =>
  useQuery({
    queryKey: STUDIO_CALENDAR_KEY,
    queryFn: getStudioCalendarStatus,
  });

export const useFailedStudioIntegrations = () =>
  useQuery({
    queryKey: STUDIO_FAILED_INTEGRATIONS_KEY,
    queryFn: getFailedStudioIntegrations,
  });

// ─── Mutations ───────────────────────────────────────────

export const useStartStudioCalendarAuthorization = () =>
  useMutation({
    mutationFn: startStudioCalendarAuthorization,
    onSuccess: (data) => {
      window.open(
        data.authorizationUrl,
        "_blank",
        "noopener,noreferrer",
      );
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

export const useUpdateAdminStudioBookingStatus = (options?: {
  onSuccess?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAdminStudioBookingStatus,
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: STUDIO_BOOKINGS_KEY });
      queryClient.invalidateQueries({
        queryKey: [...STUDIO_BOOKINGS_KEY, variables.id],
      });
      toast.success("Booking status updated");
      options?.onSuccess?.();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
};

export const useReviewAdminStudioPayment = (options?: {
  onSuccess?: () => void;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: reviewAdminStudioPayment,
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: STUDIO_BOOKINGS_KEY });
      queryClient.invalidateQueries({
        queryKey: [...STUDIO_BOOKINGS_KEY, variables.id],
      });
      toast.success("Payment reviewed");
      options?.onSuccess?.();
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
};

export const useRetryStudioCalendarSync = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: retryStudioCalendarSync,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: STUDIO_FAILED_INTEGRATIONS_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: STUDIO_CALENDAR_KEY,
      });
      toast.success("Calendar synchronization queued");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
};

export const useRetryStudioNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: retryStudioNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: STUDIO_FAILED_INTEGRATIONS_KEY,
      });
      toast.success("Notification retry queued");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
};
