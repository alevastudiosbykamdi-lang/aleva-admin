
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ImageIcon,
  Save,
  Send,
} from "lucide-react";

import {
  useStudioGallery,
  useSaveStudioGallerySelections,
  useSubmitStudioGallerySelections,
} from "@/src/api/features/studio-galleries";

import { formatDate } from "@/utils/dashboard";

export default function PhotoSelectionDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const galleryId = params.id;

  const {
    data: gallery,
    isLoading,
    isError,
  } = useStudioGallery(galleryId);

  const saveSelections = useSaveStudioGallerySelections(galleryId);
  const submitSelections = useSubmitStudioGallerySelections(galleryId);

  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[] | null>(
    null,
  );

  const selectedPhotos =
    selectedPhotoIds ??
    gallery?.originalPhotos
      .filter((photo) => photo.isSelected)
      .map((photo) => photo.id) ??
    [];

  const isSubmitted = Boolean(gallery?.selectionSubmittedAt);
  const isSaving = saveSelections.isPending;
  const isSubmitting = submitSelections.isPending;

  const togglePhoto = (photoId: string) => {
    setSelectedPhotoIds((current) => {
      const selected =
        current ??
        gallery?.originalPhotos
          .filter((photo) => photo.isSelected)
          .map((photo) => photo.id) ??
        [];

      return selected.includes(photoId)
        ? selected.filter((id) => id !== photoId)
        : [...selected, photoId];
    });
  };

  const handleSave = () => {
    saveSelections.mutate({
      photoIds: selectedPhotos,
    });
  };

  const handleSubmit = async () => {
    try {
      await saveSelections.mutateAsync({
        photoIds: selectedPhotos,
      });

      await submitSelections.mutateAsync();
    } catch {
      // Mutation errors are displayed below.
    }
  };

  if (isLoading) {
    return (
      <p className="py-20 text-center text-xs text-[#887a6d]">
        Loading your gallery...
      </p>
    );
  }

  if (isError || !gallery) {
    return (
      <div className="py-20 text-center">
        <p className="text-sm text-[#ae5d50]">
          We couldn't load this gallery. Please try again.
        </p>

        <button
          type="button"
          onClick={() => router.back()}
          className="mt-4 text-xs font-semibold text-[#9b654b]"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={() => router.push("/dashboard/selections")}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#887a6d] transition hover:text-[#9b654b]"
      >
        <ArrowLeft size={15} />
        Back to photo selections
      </button>

      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b654b]">
          Your studio moments
        </p>

        <h1 className="mt-2 font-serif text-3xl text-[#29251f] sm:text-4xl">
          {gallery.title || "Choose your photos"}
        </h1>

        <p className="mt-2 text-sm text-[#887a6d]">
          {gallery.service?.name || "Studio session"}
          <span className="mx-2">·</span>
          {formatDate(gallery.bookingDate)}
        </p>
      </div>

      <div className="rounded-2xl border border-[#e8dfd5] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-xl text-[#29251f]">
              Select your favourite photos
            </h2>

            <p className="mt-1 text-xs leading-5 text-[#887a6d]">
              Choose the original photos you would like our studio to edit.
              You can select as many as you like.
            </p>
          </div>

          <div className="shrink-0 rounded-full bg-[#f7f1eb] px-4 py-2 text-xs font-semibold text-[#9b654b]">
            {selectedPhotos.length} selected
          </div>
        </div>

        {isSubmitted && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#d9e5d8] bg-[#f3f8f1] p-4">
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-[#527b52]"
            />

            <div>
              <p className="text-xs font-semibold text-[#426442]">
                Your selections have been submitted
              </p>

              <p className="mt-1 text-[11px] leading-5 text-[#668166]">
                The studio has received your chosen photos and can begin
                working on them.
              </p>
            </div>
          </div>
        )}

        {gallery.originalPhotos.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <ImageIcon size={30} className="text-[#b39a85]" />

            <h3 className="mt-4 font-serif text-lg text-[#29251f]">
              No original photos yet
            </h3>

            <p className="mt-2 text-xs text-[#887a6d]">
              Your photos will appear here once they're uploaded by the studio.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.originalPhotos.map((photo) => {
              const isSelected = selectedPhotos.includes(photo.id);

              return (
                <button
                  key={photo.id}
                  type="button"
                  disabled={isSubmitted}
                  aria-pressed={isSelected}
                  onClick={() => togglePhoto(photo.id)}
                  className={`group relative aspect-[3/4] overflow-hidden rounded-xl border-2 bg-[#f3eee8] text-left transition ${
                    isSelected
                      ? "border-[#9b654b]"
                      : "border-transparent hover:border-[#d8ad91]"
                  } ${isSubmitted ? "cursor-default" : "cursor-pointer"}`}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption || "Original studio photo"}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div
                    className={`absolute inset-0 transition ${
                      isSelected ? "bg-[#29251f]/20" : "bg-transparent"
                    }`}
                  />

                  <span
                    className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? "border-[#9b654b] bg-[#9b654b] text-white"
                        : "border-white/80 bg-black/20 text-transparent"
                    }`}
                  >
                    <Check size={15} />
                  </span>

                  {photo.caption && (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-3 pt-8 text-[10px] text-white">
                      {photo.caption}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {gallery.originalPhotos.length > 0 && !isSubmitted && (
          <>
            {(saveSelections.isError || submitSelections.isError) && (
              <p className="mt-5 text-xs text-[#ae5d50]">
                We couldn't save your selections. Please try again.
              </p>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[#eee6de] pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d9c6b7] px-6 py-3 text-xs font-semibold text-[#9b654b] transition hover:bg-[#f7f1eb] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={14} />
                {isSaving ? "Saving..." : "Save selections"}
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={
                  selectedPhotos.length === 0 ||
                  isSaving ||
                  isSubmitting
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#29251f] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#493b30] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={14} />
                {isSubmitting ? "Submitting..." : "Submit selections"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
