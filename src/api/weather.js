export async function getWeather(city, unit = "metric") {
  const apiKey = "8fc19e14ce9a34692d8417287b0e3b15";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("City not found");
  }

  return await response.json();
}
