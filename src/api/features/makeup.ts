
import { useQuery } from "@tanstack/react-query";
import { publicApiGet } from "../requests/public";

export interface MakeupService {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  startingPrice: number | null;
  durationMinutes: number | null;
  images: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export const getMakeupServices = () =>
  publicApiGet<MakeupService[]>("/api/makeup");

export const useMakeupServices = () =>
  useQuery({
    queryKey: ["makeup"],
    queryFn: getMakeupServices,
  });
