import { getPlants } from "./api.js";
import { filterPlants } from "./filter.js";
import { searchPlants } from "./search.js";
import { sortPlants } from "./sort.js";
import { showPlants } from "./ui.js";



getPlants()

showPlants(await getPlants())

filterPlants();
searchPlants();
sortPlants()