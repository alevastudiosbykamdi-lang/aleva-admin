import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiGet, apiPost, apiPatch } from "../requests/auth";
import { publicApiGet } from "../requests/public";



export interface StudioServiceMood {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  additionalPrice: number | null;
}

export interface ServiceMoodPayload {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  additionalPrice: number | null;
}

export interface StudioService {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  tagline: string | null;
  startingPrice: number | null;
  durationMinutes: number | null;
  estimatedPhotoCount: number | null;
  coverImageUrl: string | null;
  coverImagePublicId: string | null;
  metadata: Record<string, unknown>;
  isActive: boolean;
  sortOrder: number;
  moods: StudioServiceMood[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateStudioServicePayload {
  name: string;
  slug: string;
  description?: string | null;
  tagline?: string | null;
  startingPrice?: number | null;
  durationMinutes?: number | null;
  estimatedPhotoCount?: number | null;
  coverImageUrl?: string | null;
  coverImagePublicId?: string | null;
  metadata?: Record<string, unknown>;
  isActive?: boolean;
  sortOrder?: number;
}

export interface UpdateStudioServicePayload {
  name?: string;
  slug?: string;
  description?: string | null;
  tagline?: string | null;
  startingPrice?: number | null;
  durationMinutes?: number | null;
  estimatedPhotoCount?: number | null;
  coverImageUrl?: string | null;
  coverImagePublicId?: string | null;
  metadata?: Record<string, unknown>;
  isActive?: boolean;
  sortOrder?: number;
}

export const getStudioServices = () => {
  return publicApiGet<StudioService[]>("/api/studio/services");
};
export function useStudioServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: getStudioServices,
  });
}


export const getStudioService = (slug: string) => {
  return publicApiGet<StudioService>(`/api/studio/services/${slug}`);
};

export function useStudioService(slug: string) {
  return useQuery({
    queryKey: ["services", slug],
    queryFn: () => getStudioService(slug),
    enabled: !!slug,
  });
}
