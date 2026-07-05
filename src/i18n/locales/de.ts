// Apart from this very line, this file is completely AI generated.
import { Translations } from "../types";

const de: Translations = {
  tabs: { list: "Liste", map: "Karte", settings: "Einstellungen" },
  common: {
    retry: "Erneut versuchen",
    done: "Fertig",
    clear: "Löschen",
    mapOpenErrorTitle: "Karten-App konnte nicht geöffnet werden",
    mapOpenErrorMessage: "Bitte versuche es später erneut.",
  },
  list: {
    searchPlaceholder: "Nach Namen suchen...",
    loadError: "Hotspots konnten nicht geladen werden. Verbindung prüfen.",
    empty: "Keine Hotspots für diesen Filter gefunden.",
    offlineBanner: "Offline-Version — Daten vom {date}",
  },
  filter: {
    allTypes: "Alle Typen",
    typesSelected: "{count} Typen ausgewählt",
    filterByType: "Nach Typ filtern",
    clearFilter: "Filter löschen",
    types: {
      restaurant: "Restaurant",
      cafe: "Café",
      fast_food: "Fast Food",
      bar: "Bar",
    },
  },
  sort: {
    noSort: "Keine Sortierung",
    title: "Sortieren nach",
    subtitle:
      "Mehrere aktiv? Reihenfolge ist immer: Favoriten → Entfernung → Alphabet.",
    favorites: "Favoriten zuerst",
    distance: "Entfernung (nächste zuerst)",
    alphabetical: "Alphabetisch",
  },
  settings: {
    layoutMode: "Layout-Modus",
    list: "Liste",
    grid: "Raster",
    currentWidth:
      "Aktuelle Breite: {width}px | {columns} Spalte(n) | {density}",
    densityRoomy: "geräumig",
    densityCompact: "kompakt",
    showDistance: "Entfernung anzeigen",
    showDistanceDescription:
      "Zeigt die Entfernung zu jedem Hotspot in der Liste.",
    language: "Sprache",
    offline: {
      title: "Offline-Verfügbarkeit",
      description:
        "Speichert die aktuelle Hotspot-Liste auf diesem Gerät, damit die Liste auch ohne Internet funktioniert.",
      makeAvailable: "Offline verfügbar machen",
      clearCache: "Cache leeren",
      available: "Offline verfügbar (gespeichert am {date})",
      notAvailable: "Noch nicht offline verfügbar",
      needsDataFirst:
        "Lade die Liste zuerst online, bevor du sie offline verfügbar machst.",
    },
  },
  map: {
    searchPlaceholder: "Nach Namen suchen...",
    locationError: "Standortzugriff wurde verweigert.",
  },
  detail: {
    cuisineUnknown: "Küche unbekannt",
    addressUnavailable: "Adresse nicht verfügbar",
    openingHoursTitle: "Öffnungszeiten",
    openingHoursUnavailable: "Öffnungszeiten nicht verfügbar",
    closed: "Geschlossen",
    phoneUnavailable: "Telefonnummer nicht verfügbar",
    websiteUnavailable: "Webseite nicht verfügbar",
    notePlaceholder: "Notiz hinzufügen...",
    routeButton: "Route hierher",
    mapUnavailableWeb:
      "Die Kartenansicht ist im Web nicht verfügbar.\nTeste diesen Teil über Expo Go (iOS/Android), um die echte Karte mit Live-Standort zu sehen.",
  },
  biometric: {
    unlockPrompt: "Unlock to view favorites & notes",
    tapToUnlock: "Tap to unlock",
    failedMessage: "Authentication failed. Try again.",
  },
  days: {
    full: [
      "Montag",
      "Dienstag",
      "Mittwoch",
      "Donnerstag",
      "Freitag",
      "Samstag",
      "Sonntag",
    ],
    abbr: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  },
};

export default de;
