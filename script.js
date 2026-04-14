const apiKey = "c3e977c07fa989c5f7b5e4696d207222";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const resultDiv = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value;

  if (city === "") {
    resultDiv.innerHTML = "Please enter a city!";
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod === "404") {
      resultDiv.innerHTML = "City not found!";
      return;
    }

    displayWeather(data);

  } catch (error) {
    resultDiv.innerHTML = "Error fetching data!";
    console.error(error);
  }
}

function displayWeather(data) {
  const html = `
    <h2>${data.name}</h2>
    <p>🌡️ Temp: ${data.main.temp}°C</p>
    <p>☁️ Weather: ${data.weather[0].main}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind: ${data.wind.speed} m/s</p>
  `;

  resultDiv.innerHTML = html;
}