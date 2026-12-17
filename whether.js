const citySelect = document.getElementById("city-select");
const getWeatherBtn = document.getElementById("get-weather-btn");

const weatherIcon = document.getElementById("weather-icon");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const locationEl = document.getElementById("location");

function formatValue(value, suffix = "") {
  if (value === undefined || value === null || value === "") {
    return "N/A";
  }
  return `${value}${suffix}`;
}

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${encodeURIComponent(city)}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

async function showWeather(city) {
  const data = await getWeather(city);

  if (!data) {
    alert("Something went wrong, please try again later");
    return;
  }

  const weatherInfo = Array.isArray(data.weather) ? data.weather[0] : undefined;
  const mainInfo = data.main || {};
  const windInfo = data.wind || {};

  if (weatherInfo && weatherInfo.icon) {
    weatherIcon.src = weatherInfo.icon;
    weatherIcon.alt = weatherInfo.description || weatherInfo.main || "Weather icon";
  } else {
    weatherIcon.src = "";
    weatherIcon.alt = "N/A";
  }

  locationEl.textContent = formatValue(data.name);
  weatherMain.textContent = formatValue(weatherInfo ? weatherInfo.main : undefined);
  mainTemperature.textContent = formatValue(mainInfo.temp, " °C");
  feelsLike.textContent = formatValue(mainInfo.feels_like, " °C");
  humidity.textContent = formatValue(mainInfo.humidity, "%");
  wind.textContent = formatValue(windInfo.speed, " m/s");
  windGust.textContent = formatValue(windInfo.gust, " m/s");
}

getWeatherBtn.addEventListener("click", () => {
  const selectedCity = citySelect.value;
  if (!selectedCity) {
    return;
  }
  showWeather(selectedCity);
});