
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import { LoadingMessage, ErrorMessage, EmptyMessage } from "@/src/components/shared/cards/Index";
import { formatDate } from "@/utils/dashboard";




interface PhotoGalleriesProps {
  galleries: any[];
  isLoading: boolean;
  isError: boolean;
}

 const PhotoGalleries = ({
  galleries,
  isLoading,
  isError,
}: PhotoGalleriesProps) => {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9b654b]">
            Uploaded pictures
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#29251f]">
            Please click to select your photos from here
          </h2>
        </div>

        <Link
          href="/dashboard/galleries"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#9b654b] hover:text-[#754832]"
        >
          View all
          <ArrowRight size={15} />
        </Link>
      </div>

      {isLoading ? (
        <LoadingMessage message="Loading galleries..." />
      ) : isError ? (
        <ErrorMessage message="Unable to load your galleries. Please try again." />
      ) : galleries.length === 0 ? (
        <div className="rounded-2xl border border-[#eee7df] bg-white">
          <EmptyMessage
            icon={<Camera size={25} />}
            title="Your galleries will appear here"
            description="Once your photos are ready and published, you'll be able to view them here."
            href="/dashboard/galleries"
            action="Explore galleries"
          />
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {galleries.map((gallery) => (
            <Link
              key={gallery.id}
              href={`/dashboard/galleries/${gallery.id}`}
              className="group overflow-hidden rounded-2xl border border-[#eee7df] bg-white transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-56 overflow-hidden bg-[#f5eee8]">
                {gallery.originalPhotos?.[0]?.imageUrl ? (
                  <img
                    src={gallery.originalPhotos[0].imageUrl}
                    alt={gallery.title || "Gallery photograph"}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#9b654b]">
                    <Camera size={30} strokeWidth={1.5} />
                  </div>
                )}

                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#51483f] backdrop-blur">
                  {gallery.originalPhotoCount ?? 0} photos
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[#29251f]">
                      {gallery.title ||
                        gallery.service?.name ||
                        "Photo gallery"}
                    </h3>

                    <p className="mt-1 text-xs text-[#887a6d]">
                      Added {formatDate(gallery.createdAt)}
                    </p>
                  </div>

                  <ArrowRight
                    size={18}
                    className="shrink-0 text-[#9b654b] transition group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default PhotoGalleries