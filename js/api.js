



async function getPlants(){
    const res = await fetch("../data/plants.json");
    const data = await res.json()
    console.log(data)
    return data
}


export {getPlants}