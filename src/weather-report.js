export class WeatherReport {
    constructor(city, description, conditions, temperature, dewPoint, precipitationProb) {
        this.city = city;
        this.description = description;
        this.conditions = conditions;
        this.temperature = temperature;
        this.dewPoint = dewPoint;
        this.precipitationProb = precipitationProb;

    }

    getCity() {
        return this.city;
    }

    getDescription() {
        return this.description;
    }

    getConditions() {
        return this.conditions;
    }

    getTemperature() {
        return this.temperature;
    }

    getDewPoint() {
        return this.dewPoint;
    }

    getPrecipitationProb() {
        return this.precipitationProb;
    }
}