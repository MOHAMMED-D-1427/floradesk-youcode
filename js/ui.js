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




// // ===============================

const date = new Date()
$("#date").textContent = date.getFullYear()

export {showPlants};