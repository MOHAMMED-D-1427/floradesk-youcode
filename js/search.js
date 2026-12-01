import { getPlants } from "./api.js";
import { showPlants } from "./ui.js";



const search = document.querySelector("#search-plants");

export function searchPlants(){
    search.addEventListener("input", async (e)=>{
        const data = await getPlants();

        const value = e.target.value;
        const filtered = data.filter(p => p.name.toUpperCase().includes(value.toUpperCase()) || p.scientificName.toUpperCase().includes(value.toUpperCase()))
        
        showPlants(filtered)
    })
} 





