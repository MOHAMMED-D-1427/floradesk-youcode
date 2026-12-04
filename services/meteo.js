const $ = q => document.querySelector(q)

const loading = $("#loading")

const city = $("#city");
const country = $("#country");

const temperature = $("#temp")
const wind = $("#wind")
const status = $("#status")
const tip = $("#tip")

async function cityToCoordinates(city) {
    try {
        loading.classList.remove("hidden")
        loading.classList.add("flex")

        const res = await fetch(encodeURI(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`));
        // const res = await fetch("https://httpbin.org/status/500");
        console.log(res.status)
        if(res.status >= 500){
            console.log(res)
            $("#not-found").innerHTML = 'The service is temporarily unavailable. Please try again in a few minutes ';
            return false;
        }
        
        
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        
        const data = await res.json();
        
        if(!data.results){
            $("#not-found").innerHTML = 'City not found <i class="fas fa-ban"></i>';
            return false;
        }else{
            $("#not-found").textContent = ""
        }

        return data.results[0];

    } catch(err) {
        if(err instanceof TypeError){
            $("#not-found").innerHTML = 'Network connection problem. Check your internet and try again.';
            loading.classList.add("hidden")
            loading.classList.remove("flex")
            throw new Error("Network Connection")
        }
        throw err;
    }

}

async function requestCityWeatherFromPosition(latitude, longitude) {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`)

        if (!res.ok)
            throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();
        return data;

    } catch (error) {
        console.log(error);
    }
}

export async function requestCityWeather(city) {
    const cityPosition = await cityToCoordinates(city);
    console.log("cityPosition: ",cityPosition)
    if(!cityPosition){
        // ---------------------------  loading
        loading.classList.add("hidden")
        loading.classList.remove("flex")
        return ;
    }

    const cityWeather = await requestCityWeatherFromPosition(cityPosition.latitude, cityPosition.longitude);
    
    showWeatherInfo(cityWeather, cityPosition.name, cityPosition.country);

    // ---------------------------  loading
    loading.classList.add("hidden")
    loading.classList.remove("flex")
}

// // =============================== Set weather info
const weatherStatus = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Freezing fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Heavy drizzle",
  56: "Light freezing drizzle",
  57: "Heavy freezing drizzle",
  61: "Light rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Light snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Light rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Light snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with light hail",
  99: "Thunderstorm with heavy hail"
};
const getPlantStatus = (code)=>{
    if(code >= 85) return '<i class="fa-solid fa-cloud-bolt"></i>'+weatherStatus[code];                   
    if(code >= 71 && code <= 77) return '<i class="fa-solid fa-cloud-showers-heavy"></i>'+weatherStatus[code]; 
    if(code >= 45) return '<i class="fa-solid fa-cloud-rain"></i>'+weatherStatus[code];
    // if() return '<i class="fas fa-sun"></i>'+weatherStatus[code];
    if(temp >= 27 || code <= 3) return '<i class="fas fa-sun"></i>'+weatherStatus[code];
  return "";                                                
}

const getPlantTip = (code, temp)=>{
    if(code >= 85) return "Bring plants indoors";                   
    if(code >= 71 && code <= 77) return "Cover the plants"; 
    if(code >= 45) return "Skip watering today";
    if(temp >= 27 || code <= 3) return "You need watering";
  return "";                                                   
}


function showWeatherInfo(weather, cityName, countryName){
    

    const statusCode = weather.current.weather_code
    const temp = weather.current.temperature_2m
    wind.textContent = weather.current.wind_speed_10m
    temperature.textContent = temp;
    console.log(getPlantStatus(statusCode))
    console.log(getPlantTip(statusCode, temp))
    status.innerHTML = getPlantStatus(statusCode);
    tip.textContent = getPlantTip(statusCode, temp);
    
    
    city.textContent = cityName
    country.textContent = countryName
}

document.addEventListener("click", async (e)=>{
    if(!e.target.closest("#refresh")) return;
    const cityValue = $("#search-city").value;

    if(cityValue.trim() == "") return;

     requestCityWeather(cityValue)    

});

// console.log(await requestCityWeather())