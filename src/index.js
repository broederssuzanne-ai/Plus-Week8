function refreshWeather(response) {
  let temperatureElement = document.querySelector("#current-temperature");
  let cityElement = document.querySelector("#current-city");
  let descriptionElement = document.querySelector("#description");
  let humidityElement = document.querySelector("#humidity");
  let windSpeedElement = document.querySelector("#wind-speed");
  let iconElement = document.querySelector("#icon");

  iconElement.setAttribute("src", response.data.condition.icon_url);
  iconElement.setAttribute("alt", response.data.condition.description);

  let temperature = response.data.temperature.current;

  cityElement.innerHTML = response.data.city;
  descriptionElement.innerHTML = response.data.condition.description;
  humidityElement.innerHTML = `${response.data.temperature.humidity}%`;
  windSpeedElement.innerHTML = `${response.data.wind.speed}km/h`;
  temperatureElement.innerHTML = Math.round(temperature);

  getForecast(response.data.city);
}

function searchCity(city) {
  let apiKey = "a9cb7377fc4303a9f168b4c00foteaaf";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;

  axios.get(apiUrl).then(refreshWeather);
}

function getForecast(city) {
  let apiKey = "a9cb7377fc4303a9f168b4c00foteaaf";
  let apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${city}&key=${apiKey}&units=metric`;

  axios.get(apiUrl).then(displayForecast);
}

function formatDay(timestamp) {
  let date = new Date(timestamp * 1000);
  let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return days[date.getDay()];
}

function displayForecast(response) {
  let forecastElement = document.querySelector(".weather-forecast");
  let forecast = response.data.daily;

  let forecastHTML = "";

  forecast.forEach(function (forecastDay, index) {
    if (index < 5) {
      forecastHTML =
        forecastHTML +
        `
        <div class="weather-forecast-day">
          <div class="weather-forecast-date">${formatDay(forecastDay.time)}</div>
          <img
            src="${forecastDay.condition.icon_url}"
            class="weather-forecast-icon"
            alt="${forecastDay.condition.description}"
          />
          <div class="weather-forecast-temperatures">
            <strong>${Math.round(forecastDay.temperature.maximum)}°</strong>
            ${Math.round(forecastDay.temperature.minimum)}°
          </div>
        </div>
      `;
    }
  });

  forecastElement.innerHTML = forecastHTML;
}

function search(event) {
  event.preventDefault();

  let searchInputElement = document.querySelector("#search-input");
  searchCity(searchInputElement.value);
}

function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];

  return {
    day: days[day],
    time: `${hours}:${minutes}`
  };
}

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", search);

let formattedDate = formatDate(new Date());

document.querySelector("#current-day").innerHTML = formattedDate.day;
document.querySelector("#current-time").innerHTML = formattedDate.time;

searchCity("Paris");