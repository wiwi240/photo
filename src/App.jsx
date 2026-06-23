import { useEffect, useState } from "react";
import SearchForm from "./components/SearchForm";
import PhotoGallery from "./components/PhotoGallery";
import PhotoModal from "./components/PhotoModal";
import { searchUnsplashPhotos } from "./api/unsplash";

const DEFAULT_QUERY = "JavaScript";
const PAGE_SIZE = 20;

function App() {
  const [queryInput, setQueryInput] = useState("");
  const [minWidthInput, setMinWidthInput] = useState("");
  const [activeQuery, setActiveQuery] = useState(DEFAULT_QUERY);
  const [activeMinWidth, setActiveMinWidth] = useState(0);
  const [photos, setPhotos] = useState([]);
  const [bufferedPhotos, setBufferedPhotos] = useState([]);
  const [nextPage, setNextPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    void loadPhotos({ query: DEFAULT_QUERY, minWidth: 0, reset: true });
  }, []);

  async function collectFilteredPhotos({ query, minWidth, startPage, initialBuffer }) {
    const collectedPhotos = [...initialBuffer];
    let currentPage = startPage;
    let totalPages = Infinity;

    while (collectedPhotos.length < PAGE_SIZE && currentPage <= totalPages) {
      const { photos: fetchedPhotos, totalPages: fetchedTotalPages } =
        await searchUnsplashPhotos(query, currentPage);

      totalPages = fetchedTotalPages;

      const matchingPhotos = fetchedPhotos.filter((photo) => photo.width > minWidth);
      collectedPhotos.push(...matchingPhotos);
      currentPage += 1;

      if (fetchedPhotos.length === 0) {
        break;
      }
    }

    return {
      photos: collectedPhotos.slice(0, PAGE_SIZE),
      bufferedPhotos: collectedPhotos.slice(PAGE_SIZE),
      nextPage: currentPage,
      hasMore:
        collectedPhotos.length > PAGE_SIZE || currentPage <= totalPages,
    };
  }

  async function loadPhotos({ query, minWidth, reset }) {
    setLoading(true);
    setError("");

    try {
      const startPage = reset ? 1 : nextPage;
      const result = await collectFilteredPhotos({
        query,
        minWidth,
        startPage,
        initialBuffer: reset ? [] : bufferedPhotos,
      });

      setPhotos((previousPhotos) =>
        reset ? result.photos : [...previousPhotos, ...result.photos],
      );
      setBufferedPhotos(result.bufferedPhotos);
      setNextPage(result.nextPage);
      setHasMore(result.hasMore && result.photos.length > 0);
      setActiveQuery(query);
      setActiveMinWidth(minWidth);
    } catch (fetchError) {
      setError(fetchError.message);
      if (reset) {
        setPhotos([]);
      }
      setBufferedPhotos([]);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const normalizedQuery = queryInput.trim() || DEFAULT_QUERY;
    const normalizedMinWidth = Number(minWidthInput) || 0;

    void loadPhotos({
      query: normalizedQuery,
      minWidth: normalizedMinWidth,
      reset: true,
    });
  }

  function handleSeeMore() {
    void loadPhotos({
      query: activeQuery,
      minWidth: activeMinWidth,
      reset: false,
    });
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Galerie photo</p>
        <h1>Explore des images Unsplash par thème</h1>
        <p className="hero-copy">
          Recherche un sujet, filtre les photos par largeur minimale et ouvre
          chaque image dans une modale.
        </p>
      </section>

      <SearchForm
        query={queryInput}
        minWidth={minWidthInput}
        onQueryChange={(event) => setQueryInput(event.target.value)}
        onMinWidthChange={(event) => setMinWidthInput(event.target.value)}
        onSubmit={handleSubmit}
        isLoading={loading}
      />

      <section className="results-header">
        <p>
          Résultats pour <strong>{activeQuery}</strong> avec une largeur
          supérieure à <strong>{activeMinWidth}</strong> px
        </p>
      </section>

      {error ? <p className="status-message error">{error}</p> : null}
      {!error && loading && photos.length === 0 ? (
        <p className="status-message">Chargement des photos...</p>
      ) : null}
      {!error && !loading && photos.length === 0 ? (
        <p className="status-message">
          Aucune photo ne correspond à cette recherche.
        </p>
      ) : null}

      <PhotoGallery photos={photos} onOpenPhoto={setSelectedPhoto} />

      {!error && photos.length > 0 && hasMore ? (
        <div className="cta-wrapper">
          <button
            type="button"
            className="primary-button"
            onClick={handleSeeMore}
            disabled={loading}
          >
            {loading ? "Chargement..." : "See more"}
          </button>
        </div>
      ) : null}

      <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </main>
  );
}

export default App;
