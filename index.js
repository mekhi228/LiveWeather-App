const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const cityName = document.querySelector(".cityName");
const dateElement = document.querySelector(".date"); 
const cityTemp = document.querySelector(".temp-info");
const conditon = document.querySelector(".condition"); 
const weatherIconEl = document.querySelector(".weather-icon");  
const humidityEl = document.querySelector(".humidityValue");
const windSpeedEl = document.querySelector(".windSpeed");
const apiKey ="02dca11391cc12f04ac3c49ad14eae14";

const BASE = "https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/fill/all/";

const iconMap = {
  Clear:        `${BASE}clear-day.svg`,
  Clouds:       `${BASE}cloudy.svg`,
  Rain:         `${BASE}rain.svg`,
  Snow:         `${BASE}snow.svg`,
  Thunderstorm: `${BASE}thunderstorms-rain.svg`,
  Drizzle:      `${BASE}drizzle.svg`,
  Mist:         `${BASE}mist.svg`,
  Fog:          `${BASE}fog.svg`,
  Haze:         `${BASE}haze.svg`,
};


weatherForm.addEventListener("submit", async event =>{
event.preventDefault();

const city= cityInput.value.trim();

if(city){
  try{
   const weatherData = await getWeatherData(city);
   displayWeatherInfo(weatherData);
  }
  catch(error){
  console.error("Error fetching weather data:", error);
  }
}

});

async function getWeatherData(city){

   const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

   const response = await fetch(apiUrl);

   if(!response.ok){
    throw new Error("Could not fetch weather data");
   }

   return await response.json();
}

function displayWeatherInfo(data){
const{name: city, 
  main: {temp,humidity}, 
  weather:[{description,main}],
  timezone,
  wind: {speed}} = data;

  console.log(data);

  //City
  cityName.textContent = city;

  //Date
  const nowUTC = new Date().getTime() + new Date().getTimezoneOffset() * 60000;
  const cityTime = new Date(nowUTC + timezone * 1000);

  // Format as Wed, 02,26
  const options = { weekday: 'short', month: '2-digit', day: '2-digit' };
  const formattedDate = new Intl.DateTimeFormat('en-US', options).format(cityTime);
  dateElement.textContent = formattedDate; 
  
  //Temp
  cityTemp.textContent =  `${Math.round((temp-273.15) * (9/5) + 32)}°F`;

  //Condition 
  conditon.textContent = description;

  //weather icon
  const iconSrc = iconMap[main] || `${BASE}not-available.svg`;
      weatherIconEl.src = iconSrc;

  //Humidity
  humidityEl.textContent = `${humidity}%`;

  //Wind Speed
  windSpeedEl.textContent = `${speed} m/s`;
}



