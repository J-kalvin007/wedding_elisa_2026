import type { Metadata } from "next";
import Image from "next/image";
import { getPhotos } from "@/lib/server/content";

export const metadata: Metadata = { title: "Galerie" };

export default async function GaleriePage() {
  const photos = await getPhotos();
  if (photos.length === 0) {
    return (
      <div className="page-shell section text-center">
        <p className="overline">Galerie</p>
        <h1 className="display h-section mt-3">Photos</h1>
        <p className="lead mt-6">Les photos seront bientôt disponibles.</p>
      </div>
    );
  }
  return (
    <div className="page-shell section">
      <p className="overline text-center">Souvenirs</p>
      <h1 className="display h-section mt-3 text-center">Galerie</h1>
      <span className="rule mx-auto mt-6" />
      <div className="mx-auto mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((photo) => (
          <div key={photo.id} className="mb-4 break-inside-avoid overflow-hidden reveal">
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="w-full" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" quality={85} />
            {photo.credit && <p className="mt-1 text-[0.72rem] text-pierre">{photo.credit}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
