import { createLocationModal } from "../components/modal";
import { getWeather } from "./weather";

export function setNewLocation() {
    document
    .querySelector("#location-button")
    ?.addEventListener("click", () => {
        createLocationModal((location) => {
            void getWeather(location);
        });
    });
}