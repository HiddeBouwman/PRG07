// Default language, this file was manually written.
import { Translations } from "../types";

const en: Translations = {
  tabs: { list: "List", map: "Map", settings: "Settings" },
  common: {
    retry: "Retry",
    done: "Done",
    clear: "Clear",
    mapOpenErrorTitle: "Could not open maps app",
    mapOpenErrorMessage: "Please try again later.",
  },
  list: {
    searchPlaceholder: "Search by name...",
    loadError: "Could not load food spots. Check your connection.",
    empty: "No hotspots found for this filter.",
    offlineBanner: "Offline version — data from {date}",
  },
  filter: {
    allTypes: "All types",
    typesSelected: "{count} types selected",
    filterByType: "Filter by type",
    clearFilter: "Clear filter",
    types: {
      restaurant: "Restaurant",
      cafe: "Café",
      fast_food: "Fast food",
      bar: "Bar",
    },
  },
  sort: {
    noSort: "No sorting",
    title: "Sort by",
    subtitle:
      "Multiple active? Order is always: favorites → distance → alphabetical.",
    favorites: "Favorites first",
    distance: "Distance (nearest first)",
    alphabetical: "Alphabetical",
  },
  settings: {
    layoutMode: "Layout mode",
    list: "List",
    grid: "Grid",
    currentWidth: "Current width: {width}px | {columns} column(s) | {density}",
    densityRoomy: "roomy",
    densityCompact: "compact",
    showDistance: "Show distance",
    showDistanceDescription: "Show the distance to each hotspot in the list.",
    language: "Language",
    offline: {
      title: "Offline availability",
      description:
        "Save the current hotspot list on this device so the list still works without internet.",
      makeAvailable: "Make available offline",
      clearCache: "Clear cache",
      available: "Available offline (saved {date})",
      notAvailable: "Not available offline yet",
      needsDataFirst:
        "Load the list online first before making it available offline.",
    },
  },
  map: {
    searchPlaceholder: "Search by name...",
    locationError: "Location permission was denied.",
  },
  detail: {
    cuisineUnknown: "Cuisine unknown",
    addressUnavailable: "Address unavailable",
    openingHoursTitle: "Opening hours",
    openingHoursUnavailable: "Opening hours unavailable",
    closed: "Closed",
    phoneUnavailable: "Phone number unavailable",
    websiteUnavailable: "Website unavailable",
    notePlaceholder: "Add a note...",
    routeButton: "Route to here",
    mapUnavailableWeb:
      "Map view is not available on web.\nTest this part via Expo Go (iOS/Android) to see the real map with live location.",
  },
  biometric: {
    unlockPrompt: "Unlock to view favorites & notes",
    tapToUnlock: "Tap to unlock",
    failedMessage: "Authentication failed. Try again.",
  },
  days: {
    full: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    abbr: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
};

export default en;
