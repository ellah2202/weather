import { popularLocations, type LocationData } from "./localization";
import { fetchWeather } from "./weather-info";
import { renderWeather, setNewLocation, setText } from "./utils";
import { effect, signal } from "./signal";

const defaultLocation =
    popularLocations.find((location) => location.name === "Antananarivo") ?? popularLocations[0];
const selectedLocation = signal<LocationData>(defaultLocation);

export async function getWeather(
    location: LocationData,
    abortSignal: AbortSignal
): Promise<void> {
    setText(".condition", "Loading...");

    try {
        const data = await fetchWeather(location, abortSignal);

        if (abortSignal.aborted) return;

        renderWeather(location, data);
    } catch {
        if (abortSignal.aborted) return;
        setText(".condition", "Unable to load weather");
    }
}

export function initWeather() {
    setNewLocation((location) => {
        selectedLocation.value = location;
    });

    return effect(() => {
        const location = selectedLocation.value;
        let controller = new AbortController();
        void getWeather(location, controller.signal);

        const interval = setInterval(() => {
            controller.abort();
            controller = new AbortController();
            void getWeather(location, controller.signal);
        }, 10 * 60 * 1000);

        return () => {
            clearInterval(interval);
            controller.abort();
        };
    });
}
