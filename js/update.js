import { showPlants } from "./ui.js";

const $ = q => document.querySelector(q)

// ===================================== Show Hide Modify Popup
let newPlant = {id: `plt-${Date.now()}` ,name: "", quantity: 0, price: 0, 
    category: "Aromatic", exposition: "Full sun", scientificName: "Calendula officinalis",
      watering: "Moderate", image: "assets/plant.png"}

const modifyFormPopup = $("#modify-form-popup");
const mForm = $("#modify-form");


document.addEventListener("click", (e)=>{ 
    if(e.target.closest(".modify-icon")){
        modifyFormPopup.classList.remove("hidden");
        modifyFormPopup.classList.add("flex");

        const id = e.target.closest(".modify-icon").dataset.id
        let data = JSON.parse(localStorage.getItem("plants"));
        const plant = data.find(p => p.id == id);

        mForm.querySelector("#p-name").value = plant.name;
        mForm.querySelector("#p-quantity").value = plant.quantity;
        mForm.querySelector("#p-exposition").value = plant.exposition;
        mForm.querySelector("#p-category").value = plant.category;
        mForm.querySelector("#p-price").value = plant.price;
        mForm.querySelector("#p-image").value = plant.image;

        newPlant.id = id
        newPlant.name = plant.name
        newPlant.quantity = plant.quantity
        newPlant.price = plant.price
        newPlant.exposition = plant.exposition
        newPlant.category = plant.category
        newPlant.image = plant.image

    }
})
document.addEventListener("click", (e)=>{
    if(e.target.matches("#modify-form-popup") || e.target.matches(".cancel")){
        e.preventDefault()
        modifyFormPopup.classList.add("hidden");
        modifyFormPopup.classList.remove("flex");
        mForm.reset();
    }
})


const mQtyError = $("#modify-qty-error");
const mPriceError = $("#modify-price-error");
const mNameError = $("#modify-name-error");

const nameRegex = /^([a-zA-Z][\s]*){3,}$/
const priceRegex = /^[^0-]\d{0,5}$/
const qtyRegex = /^[^0-]\d{0,5}$/

const nameMsg = "Please. Enter a valid name, at least 3 chars."
const priceMsg = "Price must be at least 1 DH"
const qtyMsg = "Quantity must be at least 1"




function validateModifyField(field, value){
    if(field == "p-name"){
        console.log(nameRegex.test(value));
        mNameError.textContent = !nameRegex.test(value) ? nameMsg : ""
        newPlant.name = value
        return nameRegex.test(value) 
        
    }else if(field == "p-price"){
        console.log(priceRegex.test(value));
        mPriceError.textContent = !priceRegex.test(value) ? priceMsg : "";
        newPlant.price = value
        return priceRegex.test(value)

    }else if(field == "p-quantity"){
        mQtyError.textContent = !qtyRegex.test(value) ? qtyMsg : "";
        newPlant.quantity = value;
        return qtyRegex.test(value)

    }else if(field == "p-category"){
        newPlant.category = value;
    }else if(field == "p-exposition"){
        newPlant.exposition = value;
    }
}

export function modifyValidation(){
    mForm.addEventListener("input", (e)=>{
        const field = e.target.id
        const value = e.target.value;
        validateModifyField(field, value);
    })
}

export function modifyPlant(){

    mForm.addEventListener("submit", (e)=>{
        console.log("From M")
        e.preventDefault();
        if(validateModifyField("p-name", newPlant.name) &&
            validateModifyField("p-price", newPlant.price) &&
                validateModifyField("p-quantity", newPlant.quantity)){
            if(newPlant.image == ''){
                newPlant.image = "assets/plant.png"
            }
            // const id = mForm.dataset.id;
            let data = JSON.parse(localStorage.getItem("plants"));
            const updated = data.map(p => p.id == newPlant.id ? newPlant : p);
            console.log(updated.slice(0,10));
            localStorage.setItem("plants", JSON.stringify(updated))
            showPlants(updated)

            modifyFormPopup.classList.add("hidden");
            modifyFormPopup.classList.remove("flex");
            mForm.reset();
        }
    })
}
