import { useEffect } from "react";

function PhotoModal({ photo, onClose }) {
  useEffect(() => {
    if (!photo) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, photo]);

  if (!photo) {
    return null;
  }

  const description =
    photo.description || photo.alt_description || "Aucune description disponible.";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-content">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Fermer la modale"
        >
          ×
        </button>

        <img
          src={photo.urls.regular}
          alt={photo.alt_description || description}
          className="modal-image"
        />
      </div>
    </div>
  );
}

export default PhotoModal;
