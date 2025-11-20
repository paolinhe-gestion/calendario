let map;
let markers = [];
let officeCoords = {
    "ALAMO":[21.6,-98.2],
    "NARANJOS":[21.2,-97.9],
    "PAPANTLA":[20.5,-97.4],
    "PAPANTLA CUMBRES":[20.55,-97.35],
    "POZA RICA":[20.53,-97.46],
    "POZA RICA REFINERIA":[20.54,-97.45],
    "POZA RICA TAJIN":[20.52,-97.46],
    "TUXPAN":[20.95,-97.4],
    "ALTAMIRA":[22.3,-97.9],
    "CIUDAD MANTE":[22.7,-99.0],
    "PANUCO":[21.7,-97.9],
    "TAMPICO MADERO":[22.2,-97.85],
    "TAMPICO NORTE":[22.3,-97.85],
    "VICTORIA ORIENTE":[23.7,-99.1],
    "VICTORIA RIO":[23.7,-99.12],
    "AGUASCALIENTES NORTE":[21.9,-102.3],
    "AGUASCALIENTES ORIENTE":[21.88,-102.27],
    "FRESNILLO":[23.17,-102.87],
    "RIO GRANDE":[23.25,-103.4],
    "ZACATECAS":[22.77,-102.57],
    "ZACATECAS GUADALUPE":[22.77,-102.54],
    "MATAMOROS PLAYA":[25.88,-97.5],
    "MATAMOROS PONIENTE":[25.88,-97.52],
    "MATAMOROS RIO":[25.87,-97.5],
    "REYNOSA":[26.07,-98.27],
    "REYNOSA BRAVO":[26.07,-98.28],
    "REYNOSA PONIENTE":[26.06,-98.29],
    "RIO BRAVO":[26.08,-98.25],
    "MONTEMORELOS":[25.27,-99.87],
    "MONTERREY PASTORA CI":[25.67,-100.3],
    "MONTERREY SULTANA CI":[25.68,-100.32],
    "SALTILLO":[25.45,-100.98],
    "SALTILLO NORTE":[25.48,-100.98],
    "SALTILLO ORIENTE":[25.46,-100.95],
    "SALTILLO SUR":[25.44,-100.97],
    "CIUDAD ACUÑA":[29.3,-100.95],
    "MONCLOVA NORTE":[26.9,-101.4],
    "NUEVA ROSITA":[27.97,-101.57],
    "NUEVO LAREDO":[27.48,-99.52],
    "PIEDRAS NEGRAS":[28.7,-100.53]
};

export function initMap(){
    map = L.map('mapContainer').setView([23.6345,-102.5528],5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
        attribution:'Map data © OpenStreetMap contributors'
    }).addTo(map);

    updateMap();
}

export function updateMap(){
    // Limpiar marcadores antiguos
    markers.forEach(m=>map.removeLayer(m));
    markers = [];

    const events = JSON.parse(localStorage.getItem('events')) || [];
    events.forEach(ev=>{
        const coords = officeCoords[ev.office];
        if(coords){
            const marker = L.marker(coords).addTo(map)
                .bindPopup(`<b>${ev.office}</b><br>${ev.note}<br><i>Clima: cargando...</i>`);
            markers.push(marker);
            updateWeatherPopup(ev.office, marker);
        }
    });
}

// Actualizar clima dentro del popup del marcador
async function updateWeatherPopup(office, marker){
    const coords = officeCoords[office];
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${coords[0]}&lon=${coords[1]}&units=metric&lang=es&appid=806b8573a0c0eb7f31532161932085cf`);
    const data = await res.json();
    const popupContent = `<b>${office}</b><br>${marker.getPopup().getContent().split('<br>')[1]}<br>🌤 ${data.weather[0].description}, ${data.main.temp}°C`;
    marker.setPopupContent(popupContent);
}
