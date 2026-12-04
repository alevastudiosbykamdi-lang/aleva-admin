
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import JSZip from "jszip";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Download,
  Images,
  Loader2,
} from "lucide-react";

import { useStudioGallery } from "@/src/api/features/studio-galleries";
import { formatDate } from "@/utils/dashboard";

export default function EditedGalleryDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { data: gallery, isLoading, isError } = useStudioGallery(params.id);

  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);
  const [isBulkDownloading, setIsBulkDownloading] = useState(false);
  const [downloadingPhotoId, setDownloadingPhotoId] = useState<string | null>(
    null,
  );
  const [downloadError, setDownloadError] = useState("");

  const editedPhotos = gallery?.editedPhotos ?? [];

  const allSelected =
    editedPhotos.length > 0 &&
    editedPhotos.every((photo) => selectedPhotoIds.includes(photo.id));

  const togglePhoto = (photoId: string) => {
    setSelectedPhotoIds((current) =>
      current.includes(photoId)
        ? current.filter((id) => id !== photoId)
        : [...current, photoId],
    );
  };

  const toggleAll = () => {
    setSelectedPhotoIds(
      allSelected ? [] : editedPhotos.map((photo) => photo.id),
    );
  };

  const getFileName = (caption: string | null, id: string) => {
    const name = caption?.trim() || `edited-photo-${id.slice(0, 8)}`;

    return (
      name.replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g, "-") ||
      `edited-photo-${id.slice(0, 8)}`
    );
  };

  const createDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleIndividualDownload = async (
    photo: (typeof editedPhotos)[number],
  ) => {
    try {
      setDownloadError("");
      setDownloadingPhotoId(photo.id);

      const response = await fetch(photo.imageUrl);

      if (!response.ok) throw new Error("Download failed");

      const blob = await response.blob();
      const extension =
        blob.type.split("/")[1]?.replace("jpeg", "jpg") || "jpg";

      createDownload(
        blob,
        `${getFileName(photo.caption, photo.id)}.${extension}`,
      );
    } catch {
      setDownloadError("We couldn't download this photo. Please try again.");
    } finally {
      setDownloadingPhotoId(null);
    }
  };

  const handleBulkDownload = async () => {
    const photosToDownload = editedPhotos.filter((photo) =>
      selectedPhotoIds.includes(photo.id),
    );

    if (!photosToDownload.length) return;

    try {
      setDownloadError("");
      setIsBulkDownloading(true);

      const zip = new JSZip();

      await Promise.all(
        photosToDownload.map(async (photo) => {
          const response = await fetch(photo.imageUrl);

          if (!response.ok) throw new Error("Download failed");

          const blob = await response.blob();
          const extension =
            blob.type.split("/")[1]?.replace("jpeg", "jpg") || "jpg";

          zip.file(
            `${getFileName(photo.caption, photo.id)}-${photo.id.slice(0, 6)}.${extension}`,
            blob,
          );
        }),
      );

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 5 },
      });

      const folderName =
        (gallery?.title || "studio-gallery")
          .replace(/[^a-z0-9-_ ]/gi, "")
          .trim()
          .replace(/\s+/g, "-") || "studio-gallery";

      createDownload(zipBlob, `${folderName}-photos.zip`);
    } catch {
      setDownloadError(
        "We couldn't download your selected photos. Please try again.",
      );
    } finally {
      setIsBulkDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[#e9e3dc] bg-white py-24 text-center">
        <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-[#e9e3dc] border-t-[#9b654b]" />
        <p className="mt-4 text-sm text-[#887a6d]">
          Opening your collection...
        </p>
      </div>
    );
  }

  if (isError || !gallery) {
    return (
      <div className="rounded-2xl border border-[#ead8d3] bg-white py-24 text-center">
        <p className="text-sm text-[#ae5d50]">
          We couldn't open this gallery. Please try again.
        </p>
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-4 text-xs font-semibold text-[#9b654b] hover:underline"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-32">
      <button
        type="button"
        onClick={() => router.push("/dashboard/edit")}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#887a6d] transition hover:text-[#9b654b]"
      >
        <ArrowLeft size={15} />
        Back to collections
      </button>

      <section className="rounded-3xl border border-[#e9e3dc] bg-white p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
              Your finished collection
            </p>

            <h1 className="mt-4 font-serif text-3xl leading-tight text-[black] sm:text-5xl">
              {gallery.title || "Your studio moments"}
            </h1>

            <p className="mt-3 text-xs text-[#887a6d]">
              {gallery.service?.name || "Studio session"}
              <span className="mx-2">·</span>
              {formatDate(gallery.bookingDate)}
            </p>
          </div>

          <div className="flex gap-3">
            <div className="min-w-28 rounded-xl bg-[#f5f1ec] px-4 py-3">
              <p className="text-2xl font-semibold text-[#29251f]">
                {editedPhotos.length}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#887a6d]">
                Photographs
              </p>
            </div>

            <div className="min-w-28 rounded-xl bg-[#f5f1ec] px-4 py-3">
              <p className="text-2xl font-semibold text-[#29251f]">
                {selectedPhotoIds.length}
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.12em] text-[#887a6d]">
                Selected
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
              <Images size={14} />
              Your photographs
            </div>

            <h2 className="mt-2 font-serif text-3xl text-[#29251f]">
              The final edits
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#887a6d]">
              Choose your favourite photographs and download them whenever
              you're ready.
            </p>
          </div>

          {editedPhotos.length > 0 && (
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#e3d8ce] bg-white px-4 py-2.5 text-xs font-semibold text-[#6e5545] transition hover:border-[#9b654b] hover:bg-[#f8f4f0]"
            >
              <CheckCheck size={15} />
              {allSelected ? "Deselect all" : "Select all"}
            </button>
          )}
        </div>

        {editedPhotos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#d9cec3] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5f1ec] text-[#9b654b]">
              <Images size={24} />
            </div>

            <h3 className="mt-5 font-serif text-2xl text-[#29251f]">
              Your photographs are on their way.
            </h3>

            <p className="mx-auto mt-3 max-w-sm text-xs leading-6 text-[#887a6d]">
              The studio hasn't uploaded any finished edits to this collection
              yet. Please check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {editedPhotos.map((photo, index) => {
              const isSelected = selectedPhotoIds.includes(photo.id);

              return (
                <article
                  key={photo.id}
                  className={`group relative overflow-hidden rounded-2xl border bg-white transition duration-200 ${
                    isSelected
                      ? "border-[#9b654b] shadow-[0_0_0_1px_#9b654b]"
                      : "border-[#e9e3dc] hover:border-[#cdb7a5]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => togglePhoto(photo.id)}
                    aria-pressed={isSelected}
                    aria-label={isSelected ? "Deselect photo" : "Select photo"}
                    className="relative block w-full overflow-hidden bg-[#f5f1ec]"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption || "Edited studio photograph"}
                      loading="lazy"
className="block aspect-[4/5] h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"                    />

                    <span
                      className={`absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition ${
                        isSelected
                          ? "border-[#9b654b] bg-[#9b654b] text-white"
                          : "border-white/80 bg-white/90 text-transparent sm:opacity-0 sm:group-hover:opacity-100"
                      }`}
                    >
                      <Check size={15} />
                    </span>

                    <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[9px] font-medium text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>

                  <div className="flex min-h-14 items-center justify-between gap-2 px-3 py-3">
                    <p className="min-w-0 truncate text-[10px] leading-5 text-[#6e6258]">
                      {photo.caption || `Photograph ${index + 1}`}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleIndividualDownload(photo)}
                      disabled={
                        isBulkDownloading || Boolean(downloadingPhotoId)
                      }
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f1ec] text-[#6e5545] transition hover:bg-[#9b654b] hover:text-white disabled:opacity-50"
                      aria-label="Download photo"
                      title="Download photo"
                    >
                      {downloadingPhotoId === photo.id ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Download size={14} />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {downloadError && (
        <p className="rounded-xl border border-[#ead8d3] bg-white px-4 py-3 text-center text-xs text-[#ae5d50]">
          {downloadError}
        </p>
      )}

      {selectedPhotoIds.length > 0 && (
        <div className="fixed inset-x-0 bottom-5 z-40 mx-auto w-[calc(100%-32px)] max-w-xl">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#29251f] px-4 py-3 text-white shadow-[0_12px_40px_rgba(0,0,0,0.2)] sm:px-6">
            <div className="min-w-0">
              <p className="text-sm font-semibold">
                {selectedPhotoIds.length} selected
              </p>
              <p className="mt-1 text-[10px] text-white/55">
                Ready to download
              </p>
            </div>

            <button
              type="button"
              onClick={handleBulkDownload}
              disabled={isBulkDownloading || Boolean(downloadingPhotoId)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#29251f] transition hover:bg-[#eadfd4] disabled:opacity-50"
            >
              {isBulkDownloading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Download size={14} />
              )}
              {isBulkDownloading ? "Preparing..." : "Download ZIP"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
