import { getPlants } from "./api.js";
import { showPlants } from "./ui.js";


const category = document.querySelector("#category")


export function filterPlants(){

    category.addEventListener("click", async (e)=>{
        const data = await getPlants()

        const value = e.target.value;
        const filtered = data.filter(p => p.category.includes(value))
        
        showPlants(filtered)
    })
}


