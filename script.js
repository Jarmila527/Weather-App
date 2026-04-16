const apiKey = 'edd92c0e5e354b958bc143508261902'; 
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherInfo = document.getElementById('weatherInfo');

searchBtn.addEventListener("click", () => {
  const city = cityInput.value;
  getWeather(city);
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5&lang=sr`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error.message);
    }

    // Trenutno vreme
    const currentTemp = data.current.temp_c;
    const currentDesc = data.current.condition.text;

    let forecastHTML = `
  <h2>${data.location.name}</h2>
  <div class="current-weather">
    <div class="current-temp">${data.current.temp_c}°C</div>
    <div class="current-condition">
        ${data.current.condition.text}
    </div>
    <img src="https:${data.current.condition.icon}">
  </div>
  <div class="forecast-container">
`;

    // Petlja kroz dane
    data.forecast.forecastday.forEach(day => {
        const date = new Date(day.date);
        const dayName = date.toLocaleDateString("sr-Latn-RS", {weekday: "long"});
        const dayNameFormatted = dayName.charAt(0).toUpperCase() + dayName.slice(1);

      forecastHTML += `
  <div class="forecast-card">
    <p><strong>${dayNameFormatted}</strong></p>
    <p>${day.day.maxtemp_c}°C / ${day.day.mintemp_c}°C</p>
    <p>${day.day.condition.text}</p>
    <img src="https:${day.day.condition.icon}" />
  </div>
`;
    });

    weatherInfo.innerHTML = forecastHTML;

  } catch (error) {
    weatherInfo.innerHTML = `<p>${error.message}</p>`;
  }
}