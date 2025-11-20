import { saveToStorage, loadFromStorage } from './storage.js';
import { syncGoogleEvent } from './google-sync.js';
import { updateMap } from './map.js';
import { updateWeather } from './weather.js';

export function openModal(day,month,year){
    const modal = document.getElementById('modal');
    modal.style.display='block';
    document.getElementById('modalDate').textContent = `${day}/${month+1}/${year}`;
    
    // Cargar oficina en select
    const officeSelect = document.getElementById('officeSelect');
    officeSelect.innerHTML='';
    JSON.parse(localStorage.getItem('offices'))?.forEach(o=>{
        const opt = document.createElement('option');
        opt.value=o; opt.textContent=o;
        officeSelect.appendChild(opt);
    });

    // Guardar evento
    document.querySelector('.save-btn').onclick = ()=>{
        const office = officeSelect.value;
        const note = document.getElementById('notesInput').value;
        const event = {day,month,year,office,note};
        saveEvent(event);
        modal.style.display='none';
    };

    // Eliminar evento
    document.querySelector('.delete-btn').onclick = ()=>{
        deleteEvent(day,month,year);
        modal.style.display='none';
    };

    // Google Calendar
    document.querySelector('.google-btn').onclick = ()=>{
        const office = officeSelect.value;
        const note = document.getElementById('notesInput').value;
        syncGoogleEvent({day,month,year,office,note});
        modal.style.display='none';
	gapi.client.calendar.events.update({...});
	gapi.client.calendar.events.delete({...});

    };
}

export function saveEvent(event){
    saveToStorage(event);
    updateMap();
    updateWeather(event.office);
}

export function deleteEvent(day,month,year){
    let events = JSON.parse(localStorage.getItem('events')) || [];
    events = events.filter(ev=>!(ev.day===day && ev.month===month && ev.year===year));
    localStorage.setItem('events', JSON.stringify(events));
    updateMap();
}
