export async function syncGoogleEvent(event){
    if(!gapi.auth2.getAuthInstance().isSignedIn.get()) {
        alert('Por favor inicia sesión en Google');
        return;
    }

    const dateStr = `${event.year}-${event.month+1}-${event.day}T09:00:00`;
    const eventBody = {
        summary: event.office,
        description: event.note,
        start:{dateTime: dateStr},
        end:{dateTime: dateStr}
    };

    try{
        // Crear evento en Google Calendar
        await gapi.client.calendar.events.insert({
            calendarId:'primary',
            resource:eventBody
		gapi.client.calendar.events.update({...});
		gapi.client.calendar.events.delete({...});

        });
        alert('Evento sincronizado con Google Calendar');
    }catch(e){
        console.error(e);
        alert('Error al sincronizar Google Calendar');
    }
}
