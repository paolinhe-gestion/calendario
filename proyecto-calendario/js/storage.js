export function saveToStorage(event){
    let events = JSON.parse(localStorage.getItem('events')) || [];
    events.push(event);
    localStorage.setItem('events', JSON.stringify(events));
}

export function loadFromStorage(){
    return JSON.parse(localStorage.getItem('events')) || [];
}

export function getPastelColor(){
    const colors = ['#FFD1DC','#FFDDA1','#C1F0F6','#D1C4E9','#C8E6C9','#FFECB3','#B2EBF2','#F8BBD0'];
    return colors[Math.floor(Math.random()*colors.length)];
}
