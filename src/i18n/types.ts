export type LanguageCode = "en" | "nl" | "de" | "fr" | "es";

export interface Translations {
  tabs: {
    list: string;
    map: string;
    settings: string;
  };
  common: {
    retry: string;
    done: string;
    clear: string;
    mapOpenErrorTitle: string;
    mapOpenErrorMessage: string;
  };
  list: {
    searchPlaceholder: string;
    loadError: string;
    empty: string;
    offlineBanner: string; // "Offline version, data from {date}"
  };
  filter: {
    allTypes: string;
    typesSelected: string; // "{count} types selected", {count} is replaced
    filterByType: string;
    clearFilter: string;
    types: {
      restaurant: string;
      cafe: string;
      fast_food: string;
      bar: string;
    };
  };
  sort: {
    noSort: string;
    title: string;
    subtitle: string;
    favorites: string;
    distance: string;
    alphabetical: string;
  };
  settings: {
    layoutMode: string;
    list: string;
    grid: string;
    currentWidth: string; // "Current width: {width}px, {columns} columns, {density}"
    densityRoomy: string;
    densityCompact: string;
    showDistance: string;
    showDistanceDescription: string;
    language: string;
    offline: {
      title: string;
      description: string;
      makeAvailable: string;
      clearCache: string;
      available: string; // "Available offline (cached {date})"
      notAvailable: string;
      needsDataFirst: string;
    };
  };
  map: {
    searchPlaceholder: string;
    locationError: string;
  };
  detail: {
    cuisineUnknown: string;
    addressUnavailable: string;
    openingHoursTitle: string;
    openingHoursUnavailable: string;
    closed: string;
    phoneUnavailable: string;
    websiteUnavailable: string;
    notePlaceholder: string;
    routeButton: string;
    mapUnavailableWeb: string;
  };
  biometric: {
    unlockPrompt: string; // shown as the Face ID / Touch ID system prompt message
    tapToUnlock: string; // placeholder shown over the locked note field
    failedMessage: string;
  };
  days: {
    full: [string, string, string, string, string, string, string]; // Mo-Su
    abbr: [string, string, string, string, string, string, string]; // Mo-Su
  };
}
