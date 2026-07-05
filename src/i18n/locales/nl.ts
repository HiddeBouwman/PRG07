// Apart from this very line, this file is completely AI generated. I did not want to take time to rewrite everything in dutch.
import { Translations } from "../types";

const nl: Translations = {
  tabs: { list: "Lijst", map: "Kaart", settings: "Instellingen" },
  common: {
    retry: "Opnieuw proberen",
    done: "Klaar",
    clear: "Wis",
    mapOpenErrorTitle: "Kon kaarten-app niet openen",
    mapOpenErrorMessage: "Probeer het later opnieuw.",
  },
  list: {
    searchPlaceholder: "Zoek op naam...",
    loadError: "Kon de hotspots niet laden. Controleer je verbinding.",
    empty: "Geen hotspots gevonden voor dit filter.",
    offlineBanner: "Offline versie — gegevens van {date}",
  },
  filter: {
    allTypes: "Alle types",
    typesSelected: "{count} types geselecteerd",
    filterByType: "Filter op type",
    clearFilter: "Wis filter",
    types: {
      restaurant: "Restaurant",
      cafe: "Café",
      fast_food: "Fast food",
      bar: "Bar",
    },
  },
  sort: {
    noSort: "Geen sortering",
    title: "Sorteer op",
    subtitle:
      "Meerdere actief? Volgorde is altijd: favorieten → afstand → alfabet.",
    favorites: "Favorieten eerst",
    distance: "Afstand (dichtstbij eerst)",
    alphabetical: "Alfabetisch",
  },
  settings: {
    layoutMode: "Layout mode",
    list: "Lijst",
    grid: "Grid",
    currentWidth:
      "Huidige breedte: {width}px | {columns} kolom(men) | {density}",
    densityRoomy: "ruim",
    densityCompact: "compact",
    showDistance: "Toon afstand",
    showDistanceDescription:
      "Laat de afstand tot elke hotspot zien in de lijst.",
    language: "Taal",
    offline: {
      title: "Offline beschikbaarheid",
      description:
        "Sla de huidige hotspot-lijst op dit toestel op, zodat de lijst ook zonder internet blijft werken.",
      makeAvailable: "Maak offline beschikbaar",
      clearCache: "Cache leegmaken",
      available: "Offline beschikbaar (opgeslagen op {date})",
      notAvailable: "Nog niet offline beschikbaar",
      needsDataFirst:
        "Laad de lijst eerst online in voordat je hem offline beschikbaar maakt.",
    },
  },
  map: {
    searchPlaceholder: "Zoek op naam...",
    locationError: "Locatietoestemming is geweigerd.",
  },
  detail: {
    cuisineUnknown: "Keuken niet bekend",
    addressUnavailable: "Adres niet beschikbaar",
    openingHoursTitle: "Openingstijden",
    openingHoursUnavailable: "Openingstijden niet beschikbaar",
    closed: "Gesloten",
    phoneUnavailable: "Telefoonnummer niet beschikbaar",
    websiteUnavailable: "Website niet beschikbaar",
    notePlaceholder: "Voeg een notitie toe...",
    routeButton: "Route naar hier",
    mapUnavailableWeb:
      "Kaartweergave is niet beschikbaar op web.\nTest dit onderdeel via Expo Go (iOS/Android) om de echte kaart met live locatie te zien.",
  },
  biometric: {
    unlockPrompt: "Ontgrendel om favorieten & notities te bekijken",
    tapToUnlock: "Tik om te ontgrendelen",
    failedMessage: "Verificatie mislukt. Probeer het opnieuw.",
  },
  days: {
    full: [
      "Maandag",
      "Dinsdag",
      "Woensdag",
      "Donderdag",
      "Vrijdag",
      "Zaterdag",
      "Zondag",
    ],
    abbr: ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"],
  },
};

export default nl;
