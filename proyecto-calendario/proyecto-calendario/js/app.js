import { renderCalendar, changeMonth } from './calendar.js';
import { loadEvents, saveEvent, deleteEvent } from './events.js';
import { initMap } from './map.js';
import { initFilters } from './filters.js';
import { initShareButtons } from './share.js';
import { initWeather } from './weather.js';
import { initPDFExport } from './pdf-export.js';
import { initGIFExport } from './gif-export.js';
import { initCollaborators } from './collaborators.js';
import { handleClientLoad } from './google-auth.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Inicialización de Google API
    handleClientLoad();

    // Render del calendario
    renderCalendar();

    // Cargar eventos guardados
    loadEvents();

    // Inicializar mapa
    initMap();

    // Inicializar filtros
    initFilters();

    // Inicializar botones de compartir
    initShareButtons();

    // Inicializar clima
    initWeather();

    // Export PDF y GIF
    initPDFExport();
    initGIFExport();

    // Colaboración
    initCollaborators();

    // Cambio de mes con animación tipo carrusel
    document.getElementById('calendar').addEventListener('monthChange', e => {
        changeMonth(e.detail.newMonth);
    });
});
