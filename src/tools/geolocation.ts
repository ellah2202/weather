
import type { LocationData } from "./localisation";

export async function getCurrentLocation(): Promise<LocationData> {

    // 1. Get GPS coordinates
    const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error("Geolocation not supported"));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                resolve,
                reject,
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000
                }
            );
        }
    );

    const { latitude, longitude } = position.coords;

    // 2. Reverse geocoding
    const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );

    if (!response.ok) {
        throw new Error("Unable to identify location");
    }

    const data = await response.json();

    // 3. Return standardized location
    return {
        name: data.city || data.locality || "Current Location",
        latitude,
        longitude,
        country: data.countryName,
        countryCode: data.countryCode.toUpperCase()
    };
}
