import { requestCityWeather } from "../services/meteo.js";
import { getPlants } from "./api.js";
import { deletePlant } from "./delete.js";
import { filterPlants } from "./filter.js";
import { searchPlants } from "./search.js";
import { sortPlants } from "./sort.js";
import { showPlants } from "./ui.js";
import { modifyPlant, modifyValidation } from "./update.js";
import { validation } from "./validation.js";



getPlants()

showPlants(await getPlants())

filterPlants();
searchPlants();
sortPlants()

validation()
modifyValidation()

modifyPlant()

deletePlant();

requestCityWeather("safi")








