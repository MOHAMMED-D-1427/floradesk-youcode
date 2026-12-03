import { getPlants } from "./api.js";
import { showPlants } from "./ui.js";



const sort = document.querySelector("#sort")


export function sortPlants(){

    sort.addEventListener("click", async (e)=>{
        const data = await getPlants()

        const value = e.target.value;
        let filtered = []
        switch(value){
            case "desc":
                filtered = [...data].sort((a,b) => b.price - a.price);
                // ==> I have spreaded it because sort modify data order, 
                //     so the last case will not reset the order
                break
            case "asc":
                filtered = [...data].sort((a,b) => a.price - b.price);
                break
            case "desc-qty":
                filtered = [...data].sort((a,b) => b.quantity - a.quantity);
                break
            case "asc-qty":
                filtered = [...data].sort((a,b) => a.quantity - b.quantity);
                break
            case "a-z":
                filtered = [...data].sort((a,b) => a.name.localeCompare(b.name));
                break
            case "z-a":
                filtered = [...data].sort((a,b) => b.name.localeCompare(a.name));
                break
            case "":
                filtered = data
                break

        }
        
        showPlants(filtered)
    })
}




