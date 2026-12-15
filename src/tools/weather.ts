
import { popularLocations, type LocationData } from "./localization";
import dayIcon from "../assets/images/day.png";
import nightIcon from "../assets/images/night.png";
import { getWeatherInfo } from "./weather-info";
import { setNewLocation } from "./utils";

const API_URL = "https://api.open-meteo.com/v1/forecast";
const defaultLocation =
    popularLocations.find((location) => location.name === "Antananarivo") ?? popularLocations[0];

interface WeatherResponse {
    current: {
        temperature_2m: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
        weather_code: number;
        is_day: number;
        time: string;
    };
}

function setText(selector: string, text: string) {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
}

export async function getWeather(location: LocationData): Promise<void> {
    const place = document.querySelector(".place");
    if (place) {
        place.innerHTML = `${location.name}, <strong>${location.countryCode}</strong>`;
    }
    setText(".condition", "Loading...");

    try {
        const query = new URLSearchParams({
            latitude: String(location.latitude),
            longitude: String(location.longitude),
            current: [
                "temperature_2m",
                "relative_humidity_2m",
                "wind_speed_10m",
                "weather_code",
                "is_day",
            ].join(","),
            temperature_unit: "celsius",
            wind_speed_unit: "kmh",
            timezone: "auto",
        });

        const response = await fetch(`${API_URL}?${query}`);
        if (!response.ok) throw new Error("Unable to load weather");

        const data = (await response.json()) as WeatherResponse;
        const { current } = data;
        const info = getWeatherInfo(current.weather_code, current.is_day === 1);

        document.documentElement.dataset.theme = info.theme;

        setText(".temp", `${Math.round(current.temperature_2m)}°C`);
        setText(".condition", info.label);
        setText(".humidity-value", `${Math.round(current.relative_humidity_2m)}%`);
        setText(".wind-value", `${Math.round(current.wind_speed_10m)} Km/h`);

        const icon = document.querySelector<HTMLImageElement>("#weather-code-icon");
        if (icon) {
            icon.src = info.icon;
            icon.alt = info.label;
        }
        const moreIcon = document.querySelector<HTMLImageElement>(".more-icon");
        if (moreIcon) {
            moreIcon.src = current.is_day === 1 ? dayIcon : nightIcon;
            moreIcon.alt = current.is_day === 1 ? "Day" : "Night";
        }

        const date = new Date(current.time);
        setText(".hour", date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
        setText(".date", date.toLocaleDateString("en-GB"));
    } catch {
        setText(".condition", "Unable to load weather");
    }
}

export function initWeather(): void {
    void getWeather(defaultLocation);
    setNewLocation();
}
