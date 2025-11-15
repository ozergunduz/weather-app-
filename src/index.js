let currentUnit = "metric"; // "metric" = °C, "imperial" = °F
let lastSearchedCity = "";  // remember last searched city

import "./style.css";
import { getWeather } from "./api/weather.js";

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const resultDiv = document.getElementById("weather-result");
const toggleBtn = document.getElementById("unit-toggle");

// ----------------------------
// SEARCH FORM
// ----------------------------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = input.value.trim();
  if (!city) return;

  lastSearchedCity = city;
  resultDiv.textContent = `Loading: ${city}...`;

  try {
    const weather = await getWeather(city, currentUnit);

    resultDiv.innerHTML = `
      <h2>${weather.name}</h2>
      <p>Temperature: ${weather.main.temp} ${currentUnit === "metric" ? "°C" : "°F"}</p>
      <p>Humidity: ${weather.main.humidity} %</p>
      <p>Wind: ${weather.wind.speed} ${currentUnit === "metric" ? "m/s" : "mph"}</p>
    `;
  } catch (error) {
    resultDiv.textContent = "City not found";
  }
});

// ----------------------------
// TOGGLE UNIT: °C <-> °F
// ----------------------------
toggleBtn.addEventListener("click", async () => {
  // switch units
  currentUnit = currentUnit === "metric" ? "imperial" : "metric";

  // visually update button text
  toggleBtn.textContent = currentUnit === "metric" ? "Switch to °F" : "Switch to °C";

  // re-fetch weather using new unit
  if (lastSearchedCity) {
    const weather = await getWeather(lastSearchedCity, currentUnit);

    resultDiv.innerHTML = `
      <h2>${weather.name}</h2>
      <p>Temperature: ${weather.main.temp} ${currentUnit === "metric" ? "°C" : "°F"}</p>
      <p>Humidity: ${weather.main.humidity} %</p>
      <p>Wind: ${weather.wind.speed} ${currentUnit === "metric" ? "m/s" : "mph"}</p>
    `;
  }
});
