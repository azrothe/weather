import "./style.css";
import { getWeatherData, getGif } from "./weather-api.js";
import { initializeFormEventListener } from "./form.js";

// console.log(await getWeatherData("London"));

const img = document.querySelector(".weather-img");
initializeFormEventListener();

// img.src = await getGif("stormy");

