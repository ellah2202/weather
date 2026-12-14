import { getCurrentLocation } from "../tools/geolocation";
import { popularLocations, type LocationData } from "../tools/localisation";



export function createLocationModal(
    onSelect: (location: LocationData) => void
) {
    const modal = document.createElement("div");

    modal.className = "location-modal-overlay";

    modal.innerHTML = `
        <section class="location-modal">

            <header class="modal-header">
                <div>
                    <h2>Choose a location</h2>
                    <p>Select a city or use your current location.</p>
                </div>

                <button class="modal-close" aria-label="Close">
                    ✕
                </button>
            </header>

            <button class="current-location">
                <span>🧭</span>
                <span>
                    <strong>Current location</strong>
                    <small>Detect my location</small>
                </span>
            </button>

            <p class="location-status" role="status"></p>

            <h3>Popular destinations</h3>

            <div class="location-list">
                ${popularLocations.map((location, index) => `
                    <button
                        class="location-option"
                        data-index="${index}"
                    >
                        <span>${location.name}</span>
                        <small>${location.countryCode}</small>
                    </button>
                `).join("")}
            </div>

        </section>
    `;

    document.body.appendChild(modal);

    const close = () => modal.remove();

    modal.querySelector(".modal-close")!
        .addEventListener("click", close);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) close();
    });

    // Select a popular destination
    modal.querySelectorAll<HTMLButtonElement>(
        ".location-option"
    ).forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);

            onSelect(popularLocations[index]);
            close();
        });
    });

    // Detect current location
    modal.querySelector<HTMLButtonElement>(
        ".current-location"
    )!.addEventListener("click", async () => {

        const status = modal.querySelector(
            ".location-status"
        )!;

        status.textContent = "Detecting your location...";

        try {
            const location = await getCurrentLocation();

            onSelect(location);
            close();

        } catch {
            status.textContent =
                "Unable to detect your location.";
        }
    });

    // Escape key
    const handleEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
            close();
        }
    };

    document.addEventListener("keydown", handleEscape);

    return {
        close: () => {
            document.removeEventListener("keydown", handleEscape);
            close();
        }
    };
}
