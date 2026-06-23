import PhotoCard from "./PhotoCard";

function PhotoGallery({ photos, onOpenPhoto }) {
  return (
    <section className="gallery" aria-live="polite">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} onOpen={onOpenPhoto} />
      ))}
    </section>
  );
}

export default PhotoGallery;
