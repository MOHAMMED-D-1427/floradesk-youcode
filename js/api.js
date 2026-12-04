


async function getPlants(){
    let data = JSON.parse(localStorage.getItem("plants")) || [];

    if(data.length != 0) return data

    try{
        const res = await fetch("../data/plants.json");
        if(!res) throw new Error("Error")

        data = await res.json()
        localStorage.setItem('plants', JSON.stringify(data))
        
        return data
    }catch(err){
        console.log("Error: ", err.message)
    }
}



export {getPlants}