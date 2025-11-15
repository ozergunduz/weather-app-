export function displayWeather(weather) {
  const app = document.getElementById("app");
  const p = document.createElement("p");
  p.textContent = `${weather.city}: ${weather.temp}°C, ${weather.description}`;
  app.appendChild(p);
}
