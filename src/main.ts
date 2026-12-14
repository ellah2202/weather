import './style/style.css'
import getWeather from './tools/weather'
import nightIcon from "./assets/images/night.png"


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main class="weather">
  <img class="logo" src="/meteo.svg" alt="Météo">

  <div class="content">
    <svg class="sun" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="core" cx="35%" cy="30%" r="75%">
          <stop offset="0" stop-color="#f8dc6a"/>
          <stop offset="1" stop-color="#b98a18"/>
        </radialGradient>
        <linearGradient id="ray" x1="0" x2="1">
          <stop offset="0" stop-color="#f3d35a"/>
          <stop offset="1" stop-color="#c29420"/>
        </linearGradient>
        <rect id="r" x="91" y="8" width="18" height="42" rx="8" fill="url(#ray)"/>
      </defs>
      <use href="#r"/>
      <use href="#r" transform="rotate(45 100 100)"/>
      <use href="#r" transform="rotate(90 100 100)"/>
      <use href="#r" transform="rotate(135 100 100)"/>
      <use href="#r" transform="rotate(180 100 100)"/>
      <use href="#r" transform="rotate(225 100 100)"/>
      <use href="#r" transform="rotate(270 100 100)"/>
      <use href="#r" transform="rotate(315 100 100)"/>
      <circle cx="100" cy="100" r="42" fill="url(#core)"/>
    </svg>

    <section class="info">
      <p class="temp">15°C</p>
      <p class="condition">Clear</p>
      <div class="place-row">
        <h1 class="place">Pristina, <strong>XK</strong></h1>
        <button id="location-button" class="search-btn" type="button" aria-label="Rechercher une ville" title="Rechercher">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </div>

      <ul class="details">
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3C16 3 7 14 7 20a9 9 0 0 0 18 0C25 14 16 3 16 3z" fill="#9fd0ff"/>
            <text x="16" y="24" text-anchor="middle" font-size="11" fill="#2f68a8">%</text>
          </svg>
          <div><span>68%</span><small>Humidity</small></div>
        </li>
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round">
            <path d="M3 11h15a4 4 0 1 0-4-4M3 17h23a4 4 0 1 1-4 4M3 23h10a3 3 0 1 1-3 3"/>
          </svg>
          <div><span>2 Km/h</span><small>Wind Speed</small></div>
        </li>
      </ul>

      <details class="more">
        <summary>Show More ↓</summary>
        <div class="see-more">
          <img src="url('${nightIcon}')"" alt="night icon">
          <p class="hour">23:25</p>
          <p class="date">25/12/2026</p>
        </div>
      </details>
    </section>
  </div>
</main>
`
getWeather()
