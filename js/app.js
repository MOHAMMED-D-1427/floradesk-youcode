import { getPlants } from "./api.js";
import { filterPlants } from "./filter.js";
import { searchPlants } from "./search.js";
import { sortPlants } from "./sort.js";
import { showPlants } from "./ui.js";
import { validation } from "./validation.js";



getPlants()

showPlants(await getPlants())

filterPlants();
searchPlants();
sortPlants()

validation()