const UNSPLASH_API_URL = "https://api.unsplash.com/search/photos";
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const RESULTS_PER_REQUEST = 30;

export async function searchUnsplashPhotos(query, page) {
  if (!UNSPLASH_ACCESS_KEY) {
    throw new Error(
      "La variable d'environnement VITE_UNSPLASH_ACCESS_KEY est manquante.",
    );
  }

  const searchParams = new URLSearchParams({
    query,
    page: String(page),
    per_page: String(RESULTS_PER_REQUEST),
  });

  const response = await fetch(`${UNSPLASH_API_URL}?${searchParams.toString()}`, {
    headers: {
      Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error(
      "La récupération des photos a échoué. Vérifie ta clé API Unsplash.",
    );
  }

  const data = await response.json();

  return {
    photos: data.results ?? [],
    totalPages: data.total_pages ?? 0,
  };
}

export { RESULTS_PER_REQUEST };
