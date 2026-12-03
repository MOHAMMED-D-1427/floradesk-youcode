import { requestCityWeather } from "../services/meteo.js";


const $ = q => document.querySelector(q)


const plantsContainer = $("#plants-container")
const inventoryValue = $("#inventory");
const totalPlants = $("#total-plants")
const globalQty = $("#gb-qty")

async function showPlants(plants){
    if(plants.length == 0){
        plantsContainer.innerHTML = "<div class='py-5 text-gray-700 font-bold'>No plant found <i class='fa-solid fa-plant-wilt text-[20px]'></i></div>"
        return ;
    } 
    plantsContainer.innerHTML = ""

    plantsContainer.innerHTML = plants.map(p => `
        <li class="plant-card m-1 relative">
            ${p.quantity < 6 ? '<span class="critical-stock"> Critical stock</span>':""}
            <span data-id="${p.id}" class="modify-icon"><i class="fas fa-pen"></i></span>
            <span data-id="${p.id}" class="delete-icon"><i class="fas fa-trash"></i></span>
            <img src="${p.image}" class="w-48.5 h-42.75 object-cover"/>
            <div class="plant-info px-1 pb-2 relative">
                <p class="font-bold w-45.5">${p.name}</p>
                <p class="text-[14px] text-gray-700 w-45.5">${p.scientificName}</p>
                <div class="text-[11px] font-bold w-45.5">
                    <span class="watering">${p.watering}</span>
                    <span class="exposition">${p.exposition}</span>
                </div>
                <div class="bg-[#029a02] p-0.75 rounded text-white font-bold w-fit"><span class="price">${p.price}</span> DH</div>
                <div class="plant-qty"><i class="fa-solid fa-seedling"></i> ${p.quantity} peices</div>
            </div>
        </li>
        `).join("");
    // ==================================== KPIs
    const calcInventory = plants.reduce((sum, p)=>{
        return sum += Number(p.price)
    }, 0)
    const gbQty = plants.reduce((sum, p)=>{
        return sum += Number(p.quantity)
    }, 0)
    inventoryValue.textContent = calcInventory;
    globalQty.textContent = gbQty;
    totalPlants.textContent = plants.length;
    
}

// ===================================== Show Hide Add Popup
const showAddPopup = $("#show-add-popup");
const addForm = $("#add-form-popup");
const form = $("#add-form");


showAddPopup.addEventListener("click", ()=>{
    addForm.classList.remove("hidden")
    addForm.classList.add("flex")
})
document.addEventListener("click", (e)=>{
    if(e.target.matches("#add-form-popup") || e.target.matches(".cancel")){
        e.preventDefault()
        addForm.classList.add("hidden");
        addForm.classList.remove("flex");
        form.reset();
    }
})
// // ===================================== Fill datalist
const moroccanCities = [
  "Agadir", "Aït Melloul", "Al Hoceima", "Assilah", "Azemmour", "Azrou",
  "Beni Mellal", "Ben Guerir", "Berkane", "Berrechid", "Boujdour", "Bouznika",
  "Casablanca", "Chefchaouen", "Dakhla", "El Aioun", "El Hajeb", "El Jadida",
  "Errachidia", "Essaouira", "Fès", "Figuig", "Fnideq", "Guelmim", "Guercif",
  "Ifrane", "Inezgane", "Kasba Tadla", "Kénitra", "Khemisset", "Khénifra",
  "Khouribga", "Ksar El Kebir", "Laâyoune", "Larache", "Marrakesh", "Martil",
  "Mdiq", "Meknès", "Midelt", "Mohammedia", "Nador", "Ouarzazate", "Oued Zem",
  "Oujda", "Ouazzane", "Rabat", "Safi", "Salé", "Sefrou", "Settat",
  "Sidi Bennour", "Sidi Ifni", "Sidi Kacem", "Sidi Slimane", "Skhirat",
  "Smara", "Souk El Arbaa", "Tan-Tan", "Tangier", "Taourirt", "Taroudant",
  "Tarfaya", "Taza", "Temara", "Tétouan", "Tiflet", "Tinghir", "Tiznit",
  "Youssoufia", "Zagora"
];

const list = document.getElementById("cities");
moroccanCities.forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    list.appendChild(option);
});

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

const city = $("#city")
const temperature = $("#temp")
const wind = $("#wind")
const status = $("#status")
const tip = $("#tip")

document.addEventListener("click", async (e)=>{
    if(!e.target.closest("#refresh")) return;
    const cityValue = $("#search-city").value;

    if(cityValue.trim() == "") return;

    const weather = await requestCityWeather(cityValue)

    if(!weather){
        $("#not-found").innerHTML = 'City not found <i class="fas fa-ban"></i>'
        return ;
    }else{
        $("#not-found").textContent = ""
    }

    const statusCode = weather.current.weather_code
    const temp = weather.current.temperature_2m
    wind.textContent = weather.current.wind_speed_10m
    temperature.textContent = temp;
    console.log(getPlantStatus(statusCode))
    console.log(getPlantTip(statusCode, temp))
    status.innerHTML = getPlantStatus(statusCode);
    tip.textContent = getPlantTip(statusCode, temp);


    city.textContent = cityValue[0].toUpperCase()+cityValue.slice(1,)

});


// // ===============================

const date = new Date()
$("#date").textContent = date.getFullYear()

export {showPlants};