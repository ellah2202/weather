
import { popularLocations, type LocationData } from "./localization";
import { fetchWeather } from "./weather-info";
import { renderWeather, setNewLocation, setText } from "./utils";
import { effect, signal } from "./signal";

const defaultLocation =
    popularLocations.find((location) => location.name === "Antananarivo") ?? popularLocations[0];
const selectedLocation = signal<LocationData>(defaultLocation);

export async function getWeather(
    location: LocationData, 
    abortSignal: AbortSignal): 
    Promise<void>
{
    setText(".condition", "Loading...");

    try {
        const data = await fetchWeather(location, abortSignal);

        if (abortSignal.aborted)
            return;

        renderWeather(location, data);
    } catch {
        setText(".condition", "Unable to load weather");
    }
}

export const initWeather = effect(() =>{

    const location = selectedLocation.value;
    let controller = new AbortController();
    getWeather(location, controller.signal);

    const interval = setInterval(() => {
        controller.abort();
        controller = new AbortController();
        getWeather(location, controller.signal);
    }, 1000);

    setNewLocation();

    return () => {
        clearInterval(interval);
        controller.abort();
    };
})
