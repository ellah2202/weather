import { createLocationModal } from "../components/modal";
import { popularLocations, type LocationData } from "./localization";
import sunIcon from "../assets/images/sun.png";
import dayIcon from "../assets/images/day.png";
import nightIcon from "../assets/images/night.png";
import cloudIcon from "../assets/images/cloud.png";
import heavyRainIcon from "../assets/images/heavy-rain.png";
import snowIcon from "../assets/images/snow.png";
import windIcon from "../assets/images/wind.png";

const API_URL = "https://api.open-meteo.com/v1/forecast";

type WeatherTheme = "clear" | "clear-night" | "cloudy" | "rain" | "snow" | "storm";

interface WeatherInfo {
    label: string;
    theme: WeatherTheme;
    icon: string;
}

function getWeatherInfo(code: number, isDay: boolean): WeatherInfo {
    if (code === 0) {
        return isDay
            ? { label: "Clear sky", theme: "clear", icon: sunIcon }
            : { label: "Clear sky", theme: "clear-night", icon: sunIcon };
    }
    if (code === 1 || code === 2) {
        return { label: code === 1 ? "Mainly clear" : "Partly cloudy", theme: isDay ? "clear" : "clear-night", icon: cloudIcon };
    }
    if (code === 3) {
        return { label: "Overcast", theme: "cloudy", icon: cloudIcon };
    }
    if (code === 45 || code === 48) {
        return { label: "Fog", theme: "cloudy", icon: windIcon };
    }
    if ([51, 53, 55].includes(code)) {
        return { label: "Drizzle", theme: "rain", icon: heavyRainIcon };
    }
    if ([56, 57].includes(code)) {
        return { label: "Freezing drizzle", theme: "rain", icon: heavyRainIcon };
    }
    if ([61, 63, 65].includes(code)) {
        return { label: "Rain", theme: "rain", icon: heavyRainIcon };
    }
    if ([66, 67].includes(code)) {
        return { label: "Freezing rain", theme: "rain", icon: heavyRainIcon };
    }
    if ([71, 73, 75, 77].includes(code)) {
        return { label: "Snow", theme: "snow", icon: snowIcon };
    }
    if ([80, 81, 82].includes(code)) {
        return { label: "Rain showers", theme: "rain", icon: heavyRainIcon };
    }
    if ([85, 86].includes(code)) {
        return { label: "Snow showers", theme: "snow", icon: snowIcon };
    }
    if ([95, 96, 99].includes(code)) {
        return { label: "Thunderstorm", theme: "storm", icon: heavyRainIcon };
    }
    return { label: "Unknown", theme: "cloudy", icon: cloudIcon };
}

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

const defaultLocation =
    popularLocations.find((location) => location.name === "Antananarivo") ?? popularLocations[0];

export function initWeather(): void {
    void getWeather(defaultLocation);

    document
        .querySelector("#location-button")
        ?.addEventListener("click", () => {
            createLocationModal((location) => {
                void getWeather(location);
            });
        });
}
