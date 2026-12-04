import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost, apiPut } from "../requests/auth";

export interface StudioGallerySummary {
  id: string;
  bookingId: string;
  status: "draft" | "available" | "archived";
  selectionSubmittedAt: string | null;
  title: string | null;
  customer: {
    id: string;
    fullName: string;
    email: string;
  };
  service: {
    id: string;
    name: string;
  } | null;
  bookingDate: string;
  createdAt: string;
  updatedAt: string;
  originalPhotoCount: number;
  editedPhotoCount: number;
}

export interface StudioGalleryPhoto {
  id: string;
  imageUrl: string;
  imagePublicId: string;
  caption: string | null;
  sortOrder: number;
  isSelected: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StudioGalleryEdit {
  id: string;
  originalPhotoId: string | null;
  imageUrl: string;
  imagePublicId: string;
  caption: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StudioGallery extends StudioGallerySummary {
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
  } | null;
  bookingTime: {
    startTime: string;
    endTime: string;
  };
  originalPhotos: StudioGalleryPhoto[];
  editedPhotos: StudioGalleryEdit[];
}

export interface SaveStudioGallerySelectionsPayload {
  photoIds: string[];
}

export const getStudioGalleries = () =>
  apiGet<StudioGallerySummary[]>("/api/studio/galleries");

export const getStudioGalleryById = (id: string) =>
  apiGet<StudioGallery>(`/api/studio/galleries/${id}`);

export const saveStudioGallerySelections = (
  id: string,
  payload: SaveStudioGallerySelectionsPayload,
) =>
  apiPut<StudioGallery>(
    `/api/studio/galleries/${id}/selections`,
    payload,
  );

export const submitStudioGallerySelections = (id: string) =>
  apiPost<StudioGallery>(
    `/api/studio/galleries/${id}/selections/submit`,
  );
export const useStudioGalleries = () =>
  useQuery({
    queryKey: ["studio-galleries"],
    queryFn: getStudioGalleries,
  });

export const useStudioGallery = (id: string) =>
  useQuery({
    queryKey: ["studio-gallery", id],
    queryFn: () => getStudioGalleryById(id),
    enabled: !!id,
  });

export const useSaveStudioGallerySelections = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SaveStudioGallerySelectionsPayload) =>
      saveStudioGallerySelections(id, payload),
    onSuccess: (data) => {
      queryClient.setQueryData(["studio-gallery", id], data);
      queryClient.invalidateQueries({
        queryKey: ["studio-galleries"],
      });
    },
  });
};

export const useSubmitStudioGallerySelections = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => submitStudioGallerySelections(id),
    onSuccess: (data) => {
      queryClient.setQueryData(["studio-gallery", id], data);
      queryClient.invalidateQueries({
        queryKey: ["studio-galleries"],
      });
    },
  });
};