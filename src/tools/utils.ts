import { createLocationModal } from "../components/modal";
import type { LocationData } from "./localization";
import { getWeatherInfo, type WeatherResponse } from "./weather-info";
import dayIcon from "../assets/images/day.png";
import nightIcon from "../assets/images/night.png";

export function setText(selector: string, text: string) {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
}

export function setNewLocation(onSelect: (location: LocationData) => void) {
    document
        .querySelector("#location-button")
        ?.addEventListener("click", () => {
            createLocationModal(onSelect);
        });
}

let clockInterval: ReturnType<typeof setInterval> | undefined;

export function startClock(utcOffsetSeconds: number) {
    if (clockInterval !== undefined) clearInterval(clockInterval);

    const tick = () => {
        const now = new Date();
        const localTime = new Date(
            now.getTime() + utcOffsetSeconds * 1000 + now.getTimezoneOffset() * 60 * 1000
        );

        setText(
            ".hour",
            localTime.toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
            })
        );
        setText(".date", localTime.toLocaleDateString("en-GB"));
    };

    tick();
    clockInterval = setInterval(tick, 1000);
}

export function stopClock() {
    if (clockInterval !== undefined) {
        clearInterval(clockInterval);
        clockInterval = undefined;
    }
}

export function renderWeather(
    location: LocationData,
    data: WeatherResponse
): void {
    const { current } = data;
    const isDay = current.is_day === 1;
    const info = getWeatherInfo(current.weather_code, isDay);

    const place = document.querySelector(".place");

    if (place) {
        place.innerHTML = `${location.name}, <strong>${location.countryCode}</strong>`;
    }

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
        moreIcon.src = isDay ? dayIcon : nightIcon;
        moreIcon.alt = isDay ? "Day" : "Night";
    }

    startClock(data.utc_offset_seconds);
}
