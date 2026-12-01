import { getPlants } from "./api.js";


const $ = q => document.querySelector(q)


const plantsContainer = $("#plants-container")

async function showPlants(){
    const plants = await getPlants()
    plantsContainer.innerHTML = ""
    //     object-fit: cover;
    // height: 171px;
    // width: 194px;
    plantsContainer.innerHTML = plants.map(p => `
        <li class="plant-card m-1">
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
window.scrollTo(50, 30000)

}

// =============== 
const date = new Date()
$("#date").textContent = date.getFullYear()

export {showPlants};