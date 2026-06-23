function PhotoCard({ photo, onOpen }) {
  const photographerName = `${photo.user?.first_name ?? ""} ${photo.user?.last_name ?? ""}`.trim();
  const description =
    photo.description || photo.alt_description || "Aucune description disponible.";

  return (
    <article className="photo-card">
      <button
        type="button"
        className="photo-button"
        onClick={() => onOpen(photo)}
        aria-label={`Ouvrir la photo ${description}`}
      >
        <img
          src={photo.urls.small}
          alt={photo.alt_description || description}
          className="photo-image"
        />
      </button>

      <div className="photo-content">
        <p className="photo-photographer">
          {photographerName || "Photographe inconnu"}
        </p>
        <p className="photo-description">{description}</p>
      </div>
    </article>
  );
}

export default PhotoCard;
