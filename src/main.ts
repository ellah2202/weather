import './style/style.css'
import { initWeather } from './tools/weather'
import sunIcon from "./assets/images/sun.png"
import dayIcon from "./assets/images/day.png"

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<main class="weather">
  <img class="logo" src="/meteo.svg" alt="Weather">

  <div class="content">
     <img id="weather-code-icon" class="sun" src="${sunIcon}" alt="Clear sky">

    <section class="info">
      <p class="temp">--°C</p>
      <p class="condition">Loading...</p>
      <div class="place-row">
        <h1 class="place">-- , <strong>--</strong></h1>
        <button id="location-button" class="search-btn" type="button" aria-label="Search for a city" title="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
      </div>

      <ul class="details">
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3C16 3 7 14 7 20a9 9 0 0 0 18 0C25 14 16 3 16 3z" fill="#9fd0ff"/>
            <text x="16" y="24" text-anchor="middle" font-size="11" fill="#2f68a8">%</text>
          </svg>
          <div><span class="humidity-value">--%</span><small>Humidity</small></div>
        </li>
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round">
            <path d="M3 11h15a4 4 0 1 0-4-4M3 17h23a4 4 0 1 1-4 4M3 23h10a3 3 0 1 1-3 3"/>
          </svg>
          <div><span class="wind-value">-- Km/h</span><small>Wind Speed</small></div>
        </li>
      </ul>

      <details class="more">
        <summary>Show More ↓</summary>
        <div class="see-more">
          <img class="more-icon" src="${dayIcon}" alt="Clear sky">
          <p class="">updated on :</p>
          <p class="hour">-- : --</p>
          <p class="date">--/--/----</p>
        </div>
      </details>
    </section>
  </div>
</main>
`

initWeather()
