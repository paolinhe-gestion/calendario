export function initFilters(){
    const filterContainer = document.getElementById('filterContainer');
    const offices = JSON.parse(localStorage.getItem('offices')) || [];
    offices.forEach(o=>{
        const cb = document.createElement('input');
        cb.type='checkbox'; cb.id=o; cb.checked=true;
        const label = document.createElement('label'); label.textContent=o;
        label.htmlFor=o;
        filterContainer.appendChild(cb); filterContainer.appendChild(label);
        cb.onchange = ()=>{ /* Filtrar días según selección */ };
    });

    const searchInput = document.getElementById('searchInput');
    searchInput.oninput = ()=>{ /* Filtrar días según texto */ };
}
