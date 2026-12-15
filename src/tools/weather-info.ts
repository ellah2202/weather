import sunIcon from "../assets/images/sun.png";
import cloudIcon from "../assets/images/cloud.png";
import heavyRainIcon from "../assets/images/heavy-rain.png";
import snowIcon from "../assets/images/snow.png";
import windIcon from "../assets/images/wind.png";
import type { LocationData } from "./localization";

const API_URL = "https://api.open-meteo.com/v1/forecast";
type WeatherTheme = "clear" | "clear-night" | "cloudy" | "rain" | "snow" | "storm";

interface WeatherInfo {
    label: string;
    theme: WeatherTheme;
    icon: string;
}

export interface WeatherResponse {
    utc_offset_seconds: number;
    current: {
        temperature_2m: number;
        relative_humidity_2m: number;
        wind_speed_10m: number;
        weather_code: number;
        is_day: number;
        time: string;
    };
}

export function getWeatherInfo(code: number, isDay: boolean): WeatherInfo {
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

export async function fetchWeather(
    location: LocationData,
    abortSignal: AbortSignal
): Promise<WeatherResponse> {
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

    const response = await fetch(`${API_URL}?${query}`, {
        signal: abortSignal,
    });

    if (!response.ok) {
        throw new Error("Unable to load weather");
    }

    return response.json() as Promise<WeatherResponse>;
}
