import { showPlants } from "./ui.js";





export function deletePlant(){
    document.addEventListener('click', (e)=>{
        const btn = e.target.closest(".delete-icon")
        if(!btn) return ;
        const confirm = window.confirm("Do you wanna delete this plant?")

        if(!confirm) return ;
        const id = btn.dataset.id;

        let data = JSON.parse(localStorage.getItem("plants"));
        const updated = data.filter(p => p.id != id);
        localStorage.setItem("plants", JSON.stringify(updated))
        showPlants(updated);

            // modifyFormPopup.classList.remove("hidden");
            // modifyFormPopup.classList.add("flex");
    })
} 









