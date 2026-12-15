
export interface LocationData {
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    countryCode: string;
}

export const popularLocations: LocationData[] = [
    {
        name: "Paris",
        latitude: 48.8566,
        longitude: 2.3522,
        country: "France",
        countryCode: "FR"
    },
    {
        name: "New York",
        latitude: 40.7128,
        longitude: -74.0060,
        country: "United States",
        countryCode: "US"
    },
    {
        name: "Tokyo",
        latitude: 35.6762,
        longitude: 139.6503,
        country: "Japan",
        countryCode: "JP"
    },
    {
        name: "London",
        latitude: 51.5072,
        longitude: -0.1276,
        country: "United Kingdom",
        countryCode: "GB"
    },
    {
        name: "Rome",
        latitude: 41.9028,
        longitude: 12.4964,
        country: "Italy",
        countryCode: "IT"
    },
    {
        name: "Berlin",
        latitude: 52.5200,
        longitude: 13.4050,
        country: "Germany",
        countryCode: "DE"
    },
    {
        name: "Dubai",
        latitude: 25.2048,
        longitude: 55.2708,
        country: "United Arab Emirates",
        countryCode: "AE"
    },
    {
        name: "Pekin",
        latitude: 34.6681,
        longitude: 104.1658,
        country: "China",
        countryCode: "CN"
    },
    {
        name: "Ottawa",
        latitude: 62.3933,
        longitude: -96.8181,
        country: "Canada",
        countryCode: "CA"
    },
    {
        name: "Moscou",
        latitude: 61.5231,
        longitude: 105.1000,
        country: "Russia",
        countryCode: "RU"
    },
    {
        name: "Sydney",
        latitude: -33.8688,
        longitude: 151.2093,
        country: "Australia",
        countryCode: "AU"
    },
    {
        name: "Antananarivo",
        latitude: -18.8792,
        longitude: 47.5079,
        country: "Madagascar",
        countryCode: "MG"
    }
];
