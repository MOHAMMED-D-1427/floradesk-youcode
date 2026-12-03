async function cityToCoordinates(city) {
    try {
        const res = await fetch(encodeURI(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`));

        if (!res.ok)
            throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();

        if(!data.results){
            return false
        }
        // console.log("Undefind City: ", !data.results)


        return data.results[0];

    } catch(error) {
        console.log(error);
    }

}

async function requestCityWeatherFromPosition(latitude, longitude) {
    try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`)

        if (!res.ok)
            throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();
        return data;

    } catch (error) {
        console.log(error);
    }
}

export async function requestCityWeather(city) {
    const cityPosition = await cityToCoordinates(city);
    if(!cityPosition){
        return false
    }
    const cityWeather = await requestCityWeatherFromPosition(cityPosition.latitude, cityPosition.longitude);
    console.log(cityWeather)
    return cityWeather;
}

// console.log(await requestCityWeather())