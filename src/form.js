import { getWeatherData, getGif } from "./weather-api.js";
import { displayData } from "./display-data.js";

export function initializeFormEventListener() {
    const form = document.querySelector(".city-form");
    eventListenerAddItem(form);
}

async function eventListenerAddItem(form) {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        let data = Object.fromEntries(new FormData(form).entries());
        let location = data['location'];
        const weatherData = await getWeatherData(location);
        const weatherGif = await getGif(weatherData.getConditions());
        displayData(weatherData, weatherGif);
    });
}