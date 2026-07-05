// Apart from this very line, this file is completely AI generated. I don't even speak french.
import { Translations } from "../types";

const fr: Translations = {
  tabs: { list: "Liste", map: "Carte", settings: "Paramètres" },
  common: {
    retry: "Réessayer",
    done: "Terminé",
    clear: "Effacer",
    mapOpenErrorTitle: "Impossible d'ouvrir l'application de cartes",
    mapOpenErrorMessage: "Veuillez réessayer plus tard.",
  },
  list: {
    searchPlaceholder: "Rechercher par nom...",
    loadError: "Impossible de charger les hotspots. Vérifiez votre connexion.",
    empty: "Aucun hotspot trouvé pour ce filtre.",
    offlineBanner: "Version hors ligne — données du {date}",
  },
  filter: {
    allTypes: "Tous les types",
    typesSelected: "{count} types sélectionnés",
    filterByType: "Filtrer par type",
    clearFilter: "Effacer le filtre",
    types: {
      restaurant: "Restaurant",
      cafe: "Café",
      fast_food: "Restauration rapide",
      bar: "Bar",
    },
  },
  sort: {
    noSort: "Aucun tri",
    title: "Trier par",
    subtitle:
      "Plusieurs actifs ? L'ordre est toujours : favoris → distance → alphabétique.",
    favorites: "Favoris d'abord",
    distance: "Distance (le plus proche d'abord)",
    alphabetical: "Alphabétique",
  },
  settings: {
    layoutMode: "Mode d'affichage",
    list: "Liste",
    grid: "Grille",
    currentWidth:
      "Largeur actuelle : {width}px | {columns} colonne(s) | {density}",
    densityRoomy: "spacieux",
    densityCompact: "compact",
    showDistance: "Afficher la distance",
    showDistanceDescription:
      "Affiche la distance jusqu'à chaque hotspot dans la liste.",
    language: "Langue",
    offline: {
      title: "Disponibilité hors ligne",
      description:
        "Enregistre la liste actuelle des hotspots sur cet appareil afin qu'elle fonctionne aussi sans internet.",
      makeAvailable: "Rendre disponible hors ligne",
      clearCache: "Vider le cache",
      available: "Disponible hors ligne (enregistré le {date})",
      notAvailable: "Pas encore disponible hors ligne",
      needsDataFirst:
        "Chargez d'abord la liste en ligne avant de la rendre disponible hors ligne.",
    },
  },
  map: {
    searchPlaceholder: "Rechercher par nom...",
    locationError: "L'autorisation de localisation a été refusée.",
  },
  detail: {
    cuisineUnknown: "Cuisine inconnue",
    addressUnavailable: "Adresse indisponible",
    openingHoursTitle: "Horaires d'ouverture",
    openingHoursUnavailable: "Horaires d'ouverture indisponibles",
    closed: "Fermé",
    phoneUnavailable: "Numéro de téléphone indisponible",
    websiteUnavailable: "Site web indisponible",
    notePlaceholder: "Ajouter une note...",
    routeButton: "Itinéraire jusqu'ici",
    mapUnavailableWeb:
      "La vue carte n'est pas disponible sur le web.\nTestez cette partie via Expo Go (iOS/Android) pour voir la vraie carte avec la localisation en direct.",
  },
  biometric: {
    unlockPrompt: "Unlock to view favorites & notes",
    tapToUnlock: "Tap to unlock",
    failedMessage: "Authentication failed. Try again.",
  },
  days: {
    full: [
      "Lundi",
      "Mardi",
      "Mercredi",
      "Jeudi",
      "Vendredi",
      "Samedi",
      "Dimanche",
    ],
    abbr: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
  },
};

export default fr;
