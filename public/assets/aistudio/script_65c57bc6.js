let allTracks = [];

// Récupération des éléments HTML
const searchInput = document.getElementById("search-input");
const suggestionsList = document.getElementById("suggestions-list");
const selectedTrackTitle = document.getElementById("selected-track-title");
const recommendationsList = document.getElementById("recommendations-list");

// Charger le fichier JSON généré par Python
fetch("tracks_knn.json")
  .then(response => response.json())
  .then(data => {
    allTracks = data;
  });

// Filtrer les chansons à chaque frappe dans la barre de recherche
searchInput.addEventListener("input", () => {
  const searchQuery = searchInput.value.toLowerCase();
  suggestionsList.innerHTML = "";

  // On attend au moins 2 caractères avant de lancer la recherche
  if (searchQuery.length < 2) return;

  // Afficher les 8 premières chansons qui correspondent
  let matchCount = 0;
  for (let i = 0; i < allTracks.length && matchCount < 8; i++) {
    const trackLabel = `${allTracks[i].title} — ${allTracks[i].artist}`;

    if (trackLabel.toLowerCase().includes(searchQuery)) {
      const suggestionItem = document.createElement("li");
      suggestionItem.textContent = trackLabel;
      suggestionItem.onclick = () => displayRecommendations(i);
      suggestionsList.appendChild(suggestionItem);
      matchCount++;
    }
  }
});

// Afficher les 5 recommandations de la chanson sélectionnée
function displayRecommendations(trackIndex) {
  const selectedTrack = allTracks[trackIndex];

  // Mettre à jour la barre de recherche et vider les suggestions
  suggestionsList.innerHTML = "";
  searchInput.value = `${selectedTrack.title} — ${selectedTrack.artist}`;

  // Afficher le titre de la section résultats
  selectedTrackTitle.textContent = `Similaires à : ${selectedTrack.title} (${selectedTrack.artist})`;

  // Vider les anciens résultats puis afficher les 5 nouveaux voisins
  recommendationsList.innerHTML = "";
  for (const recommendation of selectedTrack.recommendations) {
    const neighborTrack = allTracks[recommendation.trackId];
    const recommendationItem = document.createElement("li");
    recommendationItem.textContent = `${neighborTrack.title} — ${neighborTrack.artist} (${recommendation.similarity} %)`;
    recommendationsList.appendChild(recommendationItem);
  }
}