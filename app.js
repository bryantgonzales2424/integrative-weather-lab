const locationSelect = document.getElementById("location");
const fetchBtn = document.getElementById("fetch-btn");
const output = document.getElementById("output");

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: status ${response.status}`);
    }

    const data = await response.json();
    if (!data || !data.current_weather) {
      throw new Error("Malformed payload: missing current_weather data.");
    }

    const { temperature, windspeed } = data.current_weather;
    output.innerHTML = `
      <p><strong>Temperature:</strong> ${temperature} °C</p>
      <p><strong>Windspeed:</strong> ${windspeed} km/h</p>
    `;
  } catch (error) {
    output.innerHTML = `<div role="alert">Unable to load weather data: ${error.message}</div>`;
  }
}

fetchBtn.addEventListener("click", () => {
  const [lat, lon] = locationSelect.value.split(",");
  fetchWeather(lat, lon);
});