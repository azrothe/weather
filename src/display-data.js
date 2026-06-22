export function displayData(report, gif) {
    const city = document.getElementById("city");
    const description = document.getElementById("description");
    const conditions = document.getElementById("conditions");
    const temperature = document.getElementById("temperature");
    const dewPoint = document.getElementById("dew-point");
    const chance = document.getElementById("chance-of-precipitation");

    city.textContent = report.getCity();
    description.textContent = report.getDescription();
    conditions.textContent = report.getConditions();
    temperature.textContent = report.getTemperature() + "\u00B0F";
    dewPoint.textContent = report.getDewPoint() + "\u00B0F";
    chance.textContent = report.getPrecipitationProb() + "%";

    const img = document.querySelector('.weather-img');

    img.src = gif;
}