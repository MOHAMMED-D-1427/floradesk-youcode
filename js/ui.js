

const $ = q => document.querySelector(q)


const plantsContainer = $("#plants-container")

async function showPlants(plants){
    // const plants = await getPlants()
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
// // ===================================== Show Hide Modify Popup
// // const showModifyPopup = $("#modify-icon");

// const modifyFormPopup = $("#modify-form-popup");
// const mForm = $("#modify-form");


// document.addEventListener("click", (e)=>{ 
//     if(e.target.closest(".modify-icon")){
//         modifyFormPopup.classList.remove("hidden");
//         modifyFormPopup.classList.add("flex");
//         const id = e.target.closest(".modify-icon").dataset.id
//         // console.log(id)
//         let data = JSON.parse(localStorage.getItem("plants"));
//         const plant = data.find(p => p.id == id);
//         mForm.querySelector("#p-name").value = plant.name;
//         mForm.querySelector("#p-quantity").value = plant.quantity;
//         mForm.querySelector("#p-price").value = plant.price;
//         mForm.querySelector("#p-image").value = plant.image;
//         mForm.dataset.id = id;
        
//     }
// })
// document.addEventListener("click", (e)=>{
//     if(e.target.matches("#modify-form-popup") || e.target.matches(".cancel")){
//         e.preventDefault()
//         modifyFormPopup.classList.add("hidden");
//         modifyFormPopup.classList.remove("flex");
//         mForm.reset();
//     }
// })
// // =============== 

const date = new Date()
$("#date").textContent = date.getFullYear()

export {showPlants};