// Apart from this very line, this file is completely AI generated. I don't even speak spanish.
import { Translations } from "../types";

const es: Translations = {
  tabs: { list: "Lista", map: "Mapa", settings: "Ajustes" },
  common: {
    retry: "Reintentar",
    done: "Listo",
    clear: "Borrar",
    mapOpenErrorTitle: "No se pudo abrir la aplicación de mapas",
    mapOpenErrorMessage: "Inténtalo de nuevo más tarde.",
  },
  list: {
    searchPlaceholder: "Buscar por nombre...",
    loadError: "No se pudieron cargar los hotspots. Comprueba tu conexión.",
    empty: "No se encontraron hotspots para este filtro.",
    offlineBanner: "Versión sin conexión — datos del {date}",
  },
  filter: {
    allTypes: "Todos los tipos",
    typesSelected: "{count} tipos seleccionados",
    filterByType: "Filtrar por tipo",
    clearFilter: "Borrar filtro",
    types: {
      restaurant: "Restaurante",
      cafe: "Café",
      fast_food: "Comida rápida",
      bar: "Bar",
    },
  },
  sort: {
    noSort: "Sin ordenar",
    title: "Ordenar por",
    subtitle:
      "¿Varios activos? El orden siempre es: favoritos → distancia → alfabético.",
    favorites: "Favoritos primero",
    distance: "Distancia (más cercano primero)",
    alphabetical: "Alfabético",
  },
  settings: {
    layoutMode: "Modo de diseño",
    list: "Lista",
    grid: "Cuadrícula",
    currentWidth: "Ancho actual: {width}px | {columns} columna(s) | {density}",
    densityRoomy: "amplio",
    densityCompact: "compacto",
    showDistance: "Mostrar distancia",
    showDistanceDescription:
      "Muestra la distancia hasta cada hotspot en la lista.",
    language: "Idioma",
    offline: {
      title: "Disponibilidad sin conexión",
      description:
        "Guarda la lista actual de hotspots en este dispositivo para que la lista siga funcionando sin internet.",
      makeAvailable: "Hacer disponible sin conexión",
      clearCache: "Vaciar caché",
      available: "Disponible sin conexión (guardado el {date})",
      notAvailable: "Aún no disponible sin conexión",
      needsDataFirst:
        "Primero carga la lista en línea antes de hacerla disponible sin conexión.",
    },
  },
  map: {
    searchPlaceholder: "Buscar por nombre...",
    locationError: "Se denegó el permiso de ubicación.",
  },
  detail: {
    cuisineUnknown: "Cocina desconocida",
    addressUnavailable: "Dirección no disponible",
    openingHoursTitle: "Horario de apertura",
    openingHoursUnavailable: "Horario de apertura no disponible",
    closed: "Cerrado",
    phoneUnavailable: "Número de teléfono no disponible",
    websiteUnavailable: "Sitio web no disponible",
    notePlaceholder: "Añadir una nota...",
    routeButton: "Ruta hasta aquí",
    mapUnavailableWeb:
      "La vista de mapa no está disponible en la web.\nPrueba esta parte a través de Expo Go (iOS/Android) para ver el mapa real con ubicación en vivo.",
  },
  biometric: {
    unlockPrompt: "Unlock to view favorites & notes",
    tapToUnlock: "Tap to unlock",
    failedMessage: "Authentication failed. Try again.",
  },
  days: {
    full: [
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
      "Domingo",
    ],
    abbr: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  },
};

export default es;
