import { showPlants } from "./ui.js";

const $ = q => document.querySelector(q)

const form = $("#add-form");
const addForm = $("#add-form-popup");


// let name = ''
// let quantity = 0
// let price = 0

let newPlant = {id: Date.now() ,name: "", quantity: 0, price: 0, 
    category: "Aromatic", exposition: "Full sun", scientificName: "Calendula officinalis",
      watering: "Moderate", image: "../assets/plant.png"}

const qtyError = $("#qty-error")
const priceError = $("#price-error")
const nameError = $("#name-error")

const nameRegex = /^([a-zA-Z][\s]*){3,}$/
const priceRegex = /^[^0-]\d{0,5}$/
const qtyRegex = /^[^0-]\d{0,5}$/

const nameMsg = "Please. Enter a valid name, at least 3 chars."
const priceMsg = "Price must be at least 1 DH"
const qtyMsg = "Quantity must be at least 1"



function validateField(field, value){
    if(field == "p-name"){
        console.log(nameRegex.test(value));
        nameError.textContent = !nameRegex.test(value) ? nameMsg : ""
        newPlant.name = value
        return nameRegex.test(value) 
        
    }else if(field == "p-price"){
        console.log(priceRegex.test(value));
        priceError.textContent = !priceRegex.test(value) ? priceMsg : "";
        newPlant.price = value
        return priceRegex.test(value) 
    }else if(field == "p-quantity"){
        qtyError.textContent = !qtyRegex.test(value) ? qtyMsg : "";
        // qtyError.textContent = qtyMsg
        newPlant.quantity = value
        return qtyRegex.test(value)
    }else if(field == "p-category"){
        newPlant.category = value
    }else if(field == "p-exposition"){
        newPlant.exposition = value
    }
}

export function validation(){
    form.addEventListener("input", (e)=>{
        const field = e.target.id 
        const value = e.target.value
        validateField(field, value)
    })
}

form.addEventListener("submit", (e)=>{
    e.preventDefault();
     if(validateField("p-name", newPlant.name) && 
        validateField("p-price", newPlant.price) && 
            validateField("p-quantity", newPlant.quantity)){
        if(newPlant.image == ''){
            newPlant.image = "../assets/plant.png"
        }
        let data = JSON.parse(localStorage.getItem("plants"));
        localStorage.setItem("plants", JSON.stringify([newPlant, ...data]))
        showPlants([newPlant, ...data])
        addForm.classList.add("hidden");
        addForm.classList.remove("flex");
        form.reset();
     }
})






