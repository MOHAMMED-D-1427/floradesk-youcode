import { getPlants } from "./api.js";
import { filterPlants } from "./filter.js";
import { showPlants } from "./ui.js";



getPlants()

showPlants(await getPlants())

filterPlants()
