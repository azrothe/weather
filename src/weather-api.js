import { WeatherReport } from "./weather-report.js";

async function queryWeatherAPI(city) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=U895B8KRAS76NXV639A3DJ8V7`);
        const weatherData = await response.json();
        return weatherData;
    }
    catch (error) {
      console.error(error);
    }
}

export async function getWeatherData(city) {
    const weatherData = await queryWeatherAPI(city);
    const weatherObject = new WeatherReport(weatherData.address, weatherData.description, weatherData.currentConditions.conditions,
                                            weatherData.currentConditions.temp, weatherData.currentConditions.dew, weatherData.currentConditions.precipprob);
    return weatherObject;
}

export async function getGif(conditions) {
    try {
        const response = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=58sICVvLkHP2CIMZcjNR55IHY3Em3cae&s=weather%20${conditions}`);
        const gifData = await response.json();
        const img = await gifData.data.images.original.url;
        return img;
    } 
    catch (error) {
        console.error(error);
    }
  }