import { createLocationModal } from "../components/modal";

const url = "https://api.open-meteo.com/v1/forecast";

const params = {
    latitude: 52.52,
    longitude: 13.41,
    current: [
        "temperature_2m",
        "relative_humidity_2m",
        "wind_speed_10m",
        "weather_code",
        "is_day"
    ].join(","),
};

const query = new URLSearchParams({
    latitude: String(params.latitude),
    longitude: String(params.longitude),
    current: params.current
});

const response = await fetch(`${url}?${query}`);
const data = await response.json();


export default function getWeather() {
    console.log(data);

    document.querySelector("#location-button")!
    .addEventListener("click", () => {

        createLocationModal((location) => {
            console.log(location);
        });

    });
}


