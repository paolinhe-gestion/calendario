import { openModal } from './events.js';
import { getPastelColor } from './storage.js';

const officeList = [
    "ALAMO","NARANJOS","PAPANTLA","PAPANTLA CUMBRES","POZA RICA",
    "POZA RICA REFINERIA","POZA RICA TAJIN","TUXPAN","ALTAMIRA",
    "CIUDAD MANTE","PANUCO","TAMPICO MADERO","TAMPICO NORTE",
    "VICTORIA ORIENTE","VICTORIA RIO","AGUASCALIENTES NORTE",
    "AGUASCALIENTES ORIENTE","FRESNILLO","RIO GRANDE",
    "ZACATECAS","ZACATECAS GUADALUPE","MATAMOROS PLAYA",
    "MATAMOROS PONIENTE","MATAMOROS RIO","REYNOSA","REYNOSA BRAVO",
    "REYNOSA PONIENTE","RIO BRAVO","MONTEMORELOS",
    "MONTERREY PASTORA CI","MONTERREY SULTANA CI","SALTILLO",
    "SALTILLO NORTE","SALTILLO ORIENTE","SALTILLO SUR","CIUDAD ACUÑA",
    "MONCLOVA NORTE","NUEVA ROSITA","NUEVO LAREDO","PIEDRAS NEGRAS"
];

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

export function renderCalendar() {
    const calendarEl = document.getElementById('calendar');
    calendarEl.innerHTML = '';
    const monthYear = document.createElement('div');
    monthYear.classList.add('month-year');
    monthYear.textContent = `${new Date(currentYear, currentMonth).toLocaleString('es-ES',{month:'long', year:'numeric'})}`;
    calendarEl.appendChild(monthYear);

    const daysContainer = document.createElement('div');
    daysContainer.classList.add('days-container');

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const lastDate = new Date(currentYear, currentMonth +1,0).getDate();

    // Agregar días vacíos
    for(let i=0;i<firstDay;i++){
        const empty = document.createElement('div');
        empty.classList.add('day','empty');
        daysContainer.appendChild(empty);
    }

    // Agregar días
    for(let d=1; d<=lastDate; d++){
        const dayEl = document.createElement('div');
        dayEl.classList.add('day');
        dayEl.textContent = d;

        // Color pastel aleatorio para oficina
        dayEl.style.backgroundColor = getPastelColor();

        // Click izquierdo abre modal para evento
        dayEl.addEventListener('click',()=> openModal(d,currentMonth,currentYear));

        // Click derecho marca día inhábil
        dayEl.addEventListener('contextmenu', e=>{
            e.preventDefault();
            dayEl.classList.toggle('inhabil');
        });

        daysContainer.appendChild(dayEl);
    }

    calendarEl.appendChild(daysContainer);
}

// Cambio de mes tipo carrusel
export function changeMonth(newMonth){
    currentMonth = newMonth;
    renderCalendar();
}
