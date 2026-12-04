
import { useQuery } from "@tanstack/react-query";
import { publicApiGet } from "../requests/public";

export interface UnavailableDate {
  date: string;
  notes: string | null;
}

export interface StudioAvailabilitySlot {
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  bookedCount: number;
  remainingCapacity: number;
  isAvailable: boolean;
}

export interface StudioAvailability {
  unavailableDates: UnavailableDate[];
  slots: StudioAvailabilitySlot[];
}

export const getStudioAvailability = (from: string, to: string) => {
  return publicApiGet<StudioAvailability>(
    `/api/studio/availability?from=${from}&to=${to}`,
  );
};

export function useStudioAvailability(from: string, to: string) {
  return useQuery({
    queryKey: ["studio-availability", from, to],
    queryFn: () => getStudioAvailability(from, to),
    enabled: !!from && !!to,
  });
}
