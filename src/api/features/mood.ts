import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { publicApiGet, publicApiPatch, publicApiPost } from "../requests/public";

export interface StudioMood {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
}

export interface MoodPayload {
  name: string;
  slug: string;
  imageUrl?: string | null;
}

export const STUDIO_MOODS_KEY = ["studio-moods"];

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong.";

export const getStudioMoods = () =>
  publicApiGet<StudioMood[]>("/api/studio/moods");

export const createStudioMood = (payload: MoodPayload) =>
  publicApiPost<StudioMood>("/api/studio/moods", payload);

export const updateStudioMood = ({
  id,
  payload,
}: {
  id: string;
  payload: Partial<MoodPayload>;
}) =>
  publicApiPatch<StudioMood>(`/api/studio/moods/${id}`, payload);

export const useStudioMoods = () =>
  useQuery({
    queryKey: STUDIO_MOODS_KEY,
    queryFn: getStudioMoods,
  });

export const useCreateStudioMood = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createStudioMood,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: STUDIO_MOODS_KEY });
      toast.success("Mood created");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
};

export const useUpdateStudioMood = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateStudioMood,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: STUDIO_MOODS_KEY });
      toast.success("Mood updated");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });
};