const OPENWEATHER_KEY = "806b8573a0c0eb7f31532161932085cf";

export async function updateWeather(office){
    const events = JSON.parse(localStorage.getItem('events')) || [];
    const coords = officeCoords[office];
    if(!coords) return;
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${coords[0]}&lon=${coords[1]}&appid=806b8573a0c0eb7f31532161932085cf&units=metric&lang=es`);
    const data = await res.json();
    alert(`Clima en ${office}: ${data.weather[0].description}, ${data.main.temp}°C`);
}
